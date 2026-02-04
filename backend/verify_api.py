import urllib.request
import urllib.parse
import json
import sys

BASE_URL = "http://localhost:8000"

def make_request(url, method="GET", data=None, headers=None):
    if headers is None:
        headers = {}
    
    if data:
        if headers.get("Content-Type") == "application/json":
            data = json.dumps(data).encode("utf-8")
        else:
            data = urllib.parse.urlencode(data).encode("utf-8")
            
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req) as response:
            res_body = response.read().decode("utf-8")
            return response.status, json.loads(res_body) if res_body else None
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode("utf-8"))
    except Exception as e:
        print(f"Request failed: {e}")
        return 0, str(e)

def test_api():
    # 1. Register
    print("Testing Registration...")
    reg_data = {
        "username": "testuser_verif2",
        "email": "test_verif2@example.com",
        "password": "password123"
    }
    status, body = make_request(
        f"{BASE_URL}/register", 
        method="POST", 
        data=reg_data, 
        headers={"Content-Type": "application/json"}
    )
    if status == 200:
        print("Registration Success:", body)
    elif status == 400 and "already registered" in str(body):
         print("User already registered, proceeding...")
    else:
        print(f"Registration Failed: {status} {body}")
        return

    # 2. Login
    print("\nTesting Login...")
    login_data = {
        "username": "testuser_verif2",
        "password": "password123"
    }
    # Form data for login
    status, body = make_request(
        f"{BASE_URL}/token",
        method="POST",
        data=login_data,
        headers={"Content-Type": "application/x-www-form-urlencoded"}
    )
    
    token = None
    if status == 200:
        token = body["access_token"]
        print("Login Success, Token received.")
    else:
        print(f"Login Failed: {status} {body}")
        return

    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }

    # 3. Create Article
    print("\nTesting Create Article...")
    article_data = {
        "title": "Verification Article 2",
        "content": "This article proves the backend works (urllib).",
        "tags": "verification,test",
        "status": "published"
    }
    status, body = make_request(
        f"{BASE_URL}/articles/",
        method="POST",
        data=article_data,
        headers=headers
    )
    if status == 200:
        print("Create Article Success:", body)
    else:
        print(f"Create Article Failed: {status} {body}")

    # 4. List Articles
    print("\nTesting List Articles...")
    status, body = make_request(f"{BASE_URL}/articles/")
    if status == 200:
        articles = body
        print(f"List Articles Success. Found {len(articles)} articles.")
        found = any(a["title"] == "Verification Article 2" for a in articles)
        if found:
            print("Verification Article 2 found in list.")
        else:
             print("Verification Article 2 NOT found in list.")
    else:
        print(f"List Articles Failed: {status} {body}")

if __name__ == "__main__":
    test_api()
