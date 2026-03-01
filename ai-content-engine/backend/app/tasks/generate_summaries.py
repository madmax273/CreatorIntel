from app.tasks.celery_worker import celery_app
from app.db.mongo import Database
from app.tools.gemini_writer import generate_social_content
import asyncio
import logging
import datetime

@celery_app.task
def generate_summaries_task():
    """Finds top 5 trending un-processed articles and generates content."""
    logging.info("Starting generate_summaries_task")
    loop = asyncio.get_event_loop()
    loop.run_until_complete(process_top_trending())

async def process_top_trending():
    db = Database().client["creator_dashboard"]
    collection = db["articles"]
    
    # Cost control: Only top 5 trending that are not processed
    top_articles = await collection.find({"processed": False}).sort("trend_score", -1).limit(5).to_list(length=5)
    
    for article in top_articles:
        content = generate_social_content(article)
        
        await collection.update_one(
            {"id": article["id"]},
            {"$set": {
                "summary_content": content,
                "processed": True,
                "processed_at": datetime.datetime.utcnow()
            }}
        )
