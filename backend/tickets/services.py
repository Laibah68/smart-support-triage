from openai import OpenAI
from django.conf import settings

client = OpenAI(api_key=settings.OPENAI_API_KEY)

def generate_summary(text):
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": f"Summarize in one sentence: {text}"}]
        )
        return response.choices[0].message.content
    except:
        return text[:100]

def analyze_ticket(description):
    desc = description.lower()

    if "login" in desc or "password" in desc or "account" in desc:
        category = "Auth"
    else:
        category = "General"

    if len(description) > 100 and ("urgent" in desc or "broken" in desc):
        priority = "High"
    else:
        priority = "Normal"

    summary = generate_summary(description)

    return category, priority, summary
    