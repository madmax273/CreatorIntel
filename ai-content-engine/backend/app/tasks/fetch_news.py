from app.tasks.celery_worker import celery_app
from app.db.mongo import Database
from app.tools.rss_tool import fetch_and_normalize_rss
from app.tools.trend_tool import calculate_trend_score
import asyncio
import logging

# Define feeds to fetch
FEEDS = [
    {"url": "https://news.ycombinator.com/rss", "source": "Hacker News", "weight": 0.9},
    # Add more predefined feeds here
]

@celery_app.task
def fetch_news_task():
    """Fetches news from predefined sources, normalizes and saves."""
    logging.info("Starting fetch_news_task")
    
    all_articles = []
    for feed in FEEDS:
        articles = fetch_and_normalize_rss(feed["url"], feed["source"], feed["weight"])
        all_articles.extend(articles)
        
    # We would normally use asyncio loop to push to Mongo here.
    # Because Celery tasks are synchronous by default, we wrap the async MongoDB calls.
    loop = asyncio.get_event_loop()
    loop.run_until_complete(save_articles_and_rank(all_articles))

async def save_articles_and_rank(articles):
    db = Database().client["creator_dashboard"]
    collection = db["articles"]
    
    for article in articles:
        # Avoid overriding trend score and processed state if exists
        existing = await collection.find_one({"id": article["id"]})
        if existing:
            duplicate_count = existing.get("duplicate_count", 0) + 1
            trend_score = calculate_trend_score(
                duplicate_count, 
                existing.get("published_at"), 
                existing.get("source_weight", 1.0)
            )
            await collection.update_one(
                {"id": article["id"]}, 
                {"$set": {"duplicate_count": duplicate_count, "trend_score": trend_score}}
            )
        else:
            article["trend_score"] = calculate_trend_score(
                0, article["published_at"], article["source_weight"]
            )
            await collection.insert_one(article)
