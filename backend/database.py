from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Database Connection URL
# Using SQLite for simplicity. The file 'sql_app.db' will be created in the local directory.
SQLALCHEMY_DATABASE_URL = "sqlite:///./sql_app.db"

# Create the SQLAlchemy Engine
# check_same_thread=False is needed only for SQLite.
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# SessionLocal class
# This will be used to create database sessions for each request.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class for models
# All database models will inherit from this class.
Base = declarative_base()

# Dependency
def get_db():
    """
    Dependency generator that creates a new database session for a request
    and closes it after the request is finished. 
    This ensures connections are managed properly.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
