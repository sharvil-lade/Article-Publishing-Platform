from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from . import models, database
from .routers import users, articles

# Create database tables if they do not exist
# This is a simple way to initialize the DB. In production, use Alembic for migrations.
models.Base.metadata.create_all(bind=database.engine)

# Initialize FastAPI application
app = FastAPI(
    title="Article Publishing Platform",
    description="Backend API for managing users and articles.",
    version="1.0.0"
)

# CORS Configuration
# Defines which frontend origins are allowed to communicate with this backend.
origins = [
    "http://localhost:5173",  # Vite default port
    "http://localhost:5174",  # Vite fallback port (often used if 5173 is busy)
    "http://localhost:3000",  # Common React port
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True, # Allow cookies/auth headers
    allow_methods=["*"],    # Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"],    # Allow all headers
)

# Include Routers
# Organizes routes into separate files for better maintainability.
app.include_router(users.router)
app.include_router(articles.router)

@app.get("/")
def read_root():
    """
    Root endpoint to verify the API is running.
    """
    return {"message": "Welcome to the Article Publishing Platform API"}
