import datetime

def calculate_recency_score(published_at: datetime.datetime) -> float:
    """
    Score from 0.0 to 1.0 based on how recent the article is.
    Max score 1.0 if within last hour, decaying over 48 hours.
    """
    now = datetime.datetime.utcnow()
    age_hours = (now - published_at).total_seconds() / 3600.0
    
    if age_hours <= 1.0:
        return 1.0
    elif age_hours > 48.0:
        return 0.1
    else:
        # Linear decay from 1.0 down to ~0.1 over 48 hours
        return max(0.1, 1.0 - (age_hours / 48.0))

def calculate_trend_score(duplicate_count: int, published_at: datetime.datetime, source_weight: float) -> float:
    """
    Logic:
    trend_score =
    (duplicate_count * 0.3)
    + (recency_score * 0.4)
    + (source_weight * 0.3)
    """
    # Normalize duplicate count (assume min 0, max 10 for basic cap)
    normalized_duplicates = min(10, duplicate_count) / 10.0
    
    recency_score = calculate_recency_score(published_at)
    
    # Normalize source weight if needed, assuming it's already 0-1
    normalized_source = min(1.0, max(0.0, source_weight))
    
    trend_score = (normalized_duplicates * 0.3) + (recency_score * 0.4) + (normalized_source * 0.3)
    
    # Scale to 10 for easier reading (e.g. 8.4)
    return round(trend_score * 10, 1)
