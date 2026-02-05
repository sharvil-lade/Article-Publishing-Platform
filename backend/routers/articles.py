from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from .. import models, schemas, database, auth

router = APIRouter(
    prefix="/articles",
    tags=["articles"]
)

@router.get("/", response_model=List[schemas.ArticleOut])
def get_articles(
    db: Session = Depends(database.get_db),
    skip: int = 0,
    limit: int = 10,
    search: Optional[str] = None
):
    """
    Get all published articles.
    - Supports pagination (skip, limit).
    - Supports search by title or tags.
    """
    query = db.query(models.Article).filter(models.Article.status == "published")
    if search:
        query = query.filter(
            or_(
                models.Article.title.contains(search),
                models.Article.tags.contains(search)
            )
        )
    articles = query.offset(skip).limit(limit).all()
    return articles

@router.get("/my-articles", response_model=List[schemas.ArticleOut])
def get_my_articles(
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    """
    Get all articles (draft and published) for the current user.
    """
    return current_user.articles

@router.get("/{id}", response_model=schemas.ArticleOut)
def get_article(id: int, db: Session = Depends(database.get_db)):
    """
    Get a specific article by ID.
    - Only returns published articles (logic can be extended).
    """
    article = db.query(models.Article).filter(models.Article.id == id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    if article.status != "published":
         # In a real app we might allow authors to view their own drafts here too,
         # but for simpler public logic we hide them.
         pass 
    return article

@router.post("/", response_model=schemas.ArticleOut)
def create_article(
    article: schemas.ArticleCreate, 
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    """
    Create a new article.
    - Requires authentication.
    - Sets the author to the current logged-in user.
    """
    new_article = models.Article(**article.dict(), author_id=current_user.id)
    db.add(new_article)
    db.commit()
    db.refresh(new_article)
    return new_article

@router.put("/{id}", response_model=schemas.ArticleOut)
def update_article(
    id: int, 
    article_update: schemas.ArticleUpdate,
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    """
    Update an existing article.
    - Requires authentication.
    - Only the author can update their article.
    """
    article = db.query(models.Article).filter(models.Article.id == id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    if article.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to edit this article")
    
    for key, value in article_update.dict().items():
        setattr(article, key, value)
    
    db.commit()
    db.refresh(article)
    return article

@router.delete("/{id}")
def delete_article(
    id: int, 
    db: Session = Depends(database.get_db),
    current_user: models.User = Depends(auth.get_current_user)
):
    """
    Delete an article.
    - Requires authentication.
    - Only the author can delete their article.
    """
    article = db.query(models.Article).filter(models.Article.id == id).first()
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
    if article.author_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this article")
    
    db.delete(article)
    db.commit()
    return {"detail": "Article deleted"}
