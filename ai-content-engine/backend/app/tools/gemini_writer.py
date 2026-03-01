import google.generativeai as genai
import json
import logging
from app.core.config import settings

# Configure once
genai.configure(api_key=settings.GEMINI_API_KEY)
# Using gemini-pro which is the standard text model
model = genai.GenerativeModel('gemini-1.5-pro')

def generate_social_content(article: dict, tone: str = "professional") -> dict:
    """
    Takes an article dict (needs 'title', 'content' or 'summary') and generates
    social content across multiple platforms.
    Returns:
    {
      "summary": "...",
      "instagram_caption": "...",
      "x_thread": "...",
      "linkedin_post": "..."
    }
    """
    
    prompt = f"""
    You are an AI content engine for a creator dashboard.
    Analyze the following article and generate social media drafts in a {tone} tone.
    
    Article Title: {article.get('title', '')}
    Article URL: {article.get('url', '')}
    Target Output Format (JSON strictly without markdown formatting blocks):
    {{
      "summary": "A 2-3 sentence summary of the article.",
      "instagram_caption": "A trendy instagram caption with relevant hashtags.",
      "x_thread": "A 3-part engaging X (Twitter) thread. No emojis, keep it punchy.",
      "linkedin_post": "A clean, nicely formatted linkedin post with space and a thought provoking hook."
    }}
    
    Ensure the response is a valid JSON object.
    """
    
    try:
        response = model.generate_content(prompt)
        # Parse the JSON response
        text = response.text
        # Clean potential markdown formatting if returned
        if text.startswith("```json"):
            text = text[7:]
        if text.endswith("```"):
            text = text[:-3]
            
        result = json.loads(text.strip())
        return result
    except Exception as e:
        logging.error(f"Gemini API generation failed: {e}")
        return {
            "summary": "Generation failed.",
            "instagram_caption": "",
            "x_thread": "",
            "linkedin_post": ""
        }
