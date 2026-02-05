# Article Publishing Platform - API Documentation

## Overview

This API provides the backend services for the Article Publishing Platform. It allows users to register, login, and manage articles.

**Base URL**: `http://localhost:8000`

## Authentication

The API uses **OAuth2 with Password Flow** and **JWT (JSON Web Tokens)**.

- **Login**: POST `/token` to receive an `access_token`.
- **Protected Endpoints**: Add the header `Authorization: Bearer <your_token>` to requests.

---

## Endpoints

### 1. Authentication & Users

#### **Register New User**

Create a new user account.

- **URL**: `/register`
- **Method**: `POST`
- **Content-Type**: `application/json`
- **Request Body**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "password": "secretpassword"
  }
  ```
- **Response (200 OK)**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "id": 1,
    "is_active": true,
    "articles": []
  }
  ```

#### **Login (Get Token)**

Authenticate to receive an access token.

- **URL**: `/token`
- **Method**: `POST`
- **Content-Type**: `application/x-www-form-urlencoded`
- **Request Body**:
  - `username`: johndoe
  - `password`: secretpassword
- **Response (200 OK)**:
  ```json
  {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR...",
    "token_type": "bearer"
  }
  ```

#### **Get Current User**

Get details of the currently logged-in user.

- **URL**: `/users/me`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response (200 OK)**:
  ```json
  {
    "username": "johndoe",
    "email": "john@example.com",
    "id": 1,
    "is_active": true,
    "articles": []
  }
  ```

---

### 2. Articles

#### **List Articles (Public)**

Get a list of all **published** articles. Supports pagination and search.

- **URL**: `/articles`
- **Method**: `GET`
- **Query Parameters**:
  - `skip` (optional, default 0): Number of records to skip.
  - `limit` (optional, default 10): Max records to return.
  - `search` (optional): Filter by title or tags.
- **Example**: `GET /articles?limit=5&search=tech`
- **Response (200 OK)**:
  ```json
  [
    {
      "title": "My First Post",
      "content": "Hello world...",
      "tags": "intro,tech",
      "status": "published",
      "id": 1,
      "author_id": 1,
      "created_at": "2023-10-27T10:00:00",
      "updated_at": null
    }
  ]
  ```

#### **Get My Articles (Dashboard)**

Get all articles (published and draft) for the current logged-in user.

- **URL**: `/articles/my-articles`
- **Method**: `GET`
- **Headers**: `Authorization: Bearer <token>`
- **Response (200 OK)**: Returns list of user's articles.

#### **Get Article Details**

Get full details of a specific article.

- **URL**: `/articles/{id}`
- **Method**: `GET`
- **Response (200 OK)**:
  ```json
  {
    "title": "My First Post",
    "content": "Hello world content...",
    "tags": "intro,tech",
    "status": "published",
    "id": 1,
    "author_id": 1,
    "created_at": "2023-10-27T10:00:00",
    "updated_at": null
  }
  ```

#### **Create Article**

Create a new article (Draft or Published).

- **URL**: `/articles`
- **Method**: `POST`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "title": "Machine Learning 101",
    "content": "Deep dive into ML...",
    "tags": "ai,ml",
    "status": "draft"
  }
  ```
- **Response (200 OK)**: Returns the created article object.

#### **Update Article**

Update an existing article. Only the author can update their article.

- **URL**: `/articles/{id}`
- **Method**: `PUT`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
  ```json
  {
    "title": "Machine Learning 101 (Updated)",
    "content": "Updated content...",
    "tags": "ai,ml,tech",
    "status": "published"
  }
  ```
- **Response (200 OK)**: Returns the updated article object.

#### **Delete Article**

Delete an article. Only the author can delete their article.

- **URL**: `/articles/{id}`
- **Method**: `DELETE`
- **Headers**: `Authorization: Bearer <token>`
- **Response (200 OK)**:
  ```json
  {
    "detail": "Article deleted"
  }
  ```
