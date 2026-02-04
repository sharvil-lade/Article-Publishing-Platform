from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, Text, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base

class User(Base):
    """
    User Model
    Represents a registered user in the system.
    """
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String) # Stores the bcrypt hash, never the plain password
    is_active = Column(Boolean, default=True)

    # Relationships
    # One-to-Many relationship with Article. One user can write many articles.
    articles = relationship("Article", back_populates="author")

class Article(Base):
    """
    Article Model
    Represents a blog post or article.
    """
    __tablename__ = "articles"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content = Column(Text) # Uses Text type for longer content
    tags = Column(String)  # Stored as comma-separated string (e.g., "tech,life")
    status = Column(String, default="draft")  # Enum-like string: 'draft' or 'published'
    author_id = Column(Integer, ForeignKey("users.id")) # Foreign key linking to User
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    author = relationship("User", back_populates="articles")
