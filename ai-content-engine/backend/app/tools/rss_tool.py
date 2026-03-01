import feedparser
import datetime
import hashlib

def fetch_and_normalize_rss(feed_url: str, source_name: str, source_weight: float = 1.0):
    """
    Fetches RSS feed and normalizes articles.
    Returns clean list of dicts.
    """
    feed = feedparser.parse(feed_url)
    articles = []
    
    for entry in feed.entries:
        title = entry.get("title", "")
        link = entry.get("link", "")
        
        # Parse published date
        published_parsed = entry.get("published_parsed")
        if published_parsed:
            published_at = datetime.datetime(*published_parsed[:6])
        else:
            published_at = datetime.datetime.utcnow()
            
        # Create a deterministic ID to avoid duplicates
        article_id_str = f"{source_name}_{link}"
        article_hash = hashlib.sha256(article_id_str.encode("utf-8")).hexdigest()
        
        articles.append({
            "id": article_hash,
            "title": title,
            "url": link,
            "source": source_name,
            "source_weight": source_weight,
            "published_at": published_at,
            "fetched_at": datetime.datetime.utcnow(),
            "trend_score": 0.0,
            "duplicate_count": 0,
            "processed": False
        })
        
    return articles
