from app.tasks.celery_worker import celery_app
from app.db.mongo import Database
import asyncio
import logging

@celery_app.task
def send_daily_digest_task(email_address: str = "creator@example.com"):
    """
    Finds top 3 trending topics and sends an email.
    Email contains: 3 headlines, trend score, link to dashboard.
    """
    logging.info("Starting send_daily_digest_task")
    loop = asyncio.get_event_loop()
    loop.run_until_complete(prepare_and_send_email(email_address))

async def prepare_and_send_email(email_address: str):
    db = Database().client["creator_dashboard"]
    collection = db["articles"]
    
    # Get top 3
    top_articles = await collection.find({}).sort("trend_score", -1).limit(3).to_list(length=3)
    
    if not top_articles:
        return
        
    subject = "🔥 Today's Top 3 Trending Topics"
    body = "Here are the top trending topics to post about today:\n\n"
    
    for idx, article in enumerate(top_articles):
        body += f"{idx+1}. {article.get('title')} (🔥 {article.get('trend_score')})\n"
        
    body += "\n[ View Dashboard ] to see AI generated drafts!"
    
    # In a real app, integrate SendGrid/Resend
    logging.info(f"Sending Email to {email_address} | Subject: {subject} | Body: \n{body}")
