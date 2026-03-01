from fastapi import APIRouter, HTTPException
from typing import List, Optional
from app.db.mongo import get_database
import math

router = APIRouter()

@router.get("/articles")
async def get_articles(page: int = 1, limit: int = 20):
    db = get_database()
    skip = (page - 1) * limit
    cursor = db["articles"].find().sort("published_at", -1).skip(skip).limit(limit)
    articles = await cursor.to_list(length=limit)
    
    # Clean up ObjectId for JSON response
    for a in articles:
        a["_id"] = str(a["_id"])
        
    return {"articles": articles, "page": page, "limit": limit}

@router.get("/trending")
async def get_trending(limit: int = 10):
    db = get_database()
    cursor = db["articles"].find().sort("trend_score", -1).limit(limit)
    articles = await cursor.to_list(length=limit)
    
    for a in articles:
        a["_id"] = str(a["_id"])
        
    return {"trending": articles}

@router.get("/article/{article_id}")
async def get_article(article_id: str):
    db = get_database()
    article = await db["articles"].find_one({"id": article_id})
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
        
    article["_id"] = str(article["_id"])
    return article

@router.get("/summary/{article_id}")
async def get_summary(article_id: str):
    db = get_database()
    article = await db["articles"].find_one({"id": article_id})
    
    if not article:
        raise HTTPException(status_code=404, detail="Article not found")
        
    if not article.get("summary_content"):
        raise HTTPException(status_code=404, detail="Summary not generated for this article yet.")
        
    return {
        "article_id": article_id,
        "content": article["summary_content"]
    }
