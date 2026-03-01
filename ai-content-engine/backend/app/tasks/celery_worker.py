from celery import Celery
from app.core.config import settings

# Initialize Celery app
celery_app = Celery(
    "worker",
    broker=settings.REDIS_URL,
    backend=settings.REDIS_URL,
    include=['app.tasks.fetch_news', 'app.tasks.generate_summaries']  # Define later
)

celery_app.conf.update(
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"]
)
