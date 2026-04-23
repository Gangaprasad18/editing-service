import os
import smtplib
from email.mime.text import MIMEText

EMAIL = os.getenv("SMTP_EMAIL", "capitalcreator100k@gmail.com")
PASSWORD = "abhk jxyo imcx qqcw"
RECIPIENT = os.getenv("SMTP_RECIPIENT", EMAIL)


def send_email(data):
    # ❌ Prevent sending if credentials not set
    if not EMAIL or not PASSWORD:
        return {
            "sent": False,
            "reason": "Email credentials are not configured.",
        }

    # ✅ Clean & safe data extraction
    name = data.get("name", "N/A")
    email = data.get("email", "N/A")
    phone = data.get("phone", "N/A")
    instagram = data.get("instagram", "N/A")
    service = data.get("service", "N/A")
    goal = data.get("goal", "N/A")

    # ✅ Professional formatted message
    message = f"""
🔥 New Client Lead Received

Name: {name}
Email: {email}
Phone: {phone}
Instagram: {instagram}

Service Interested: {service}

Goal:
{goal}

---
🚀 Instagram Agency System
"""

    msg = MIMEText(message)
    msg["Subject"] = "🚀 New Client Lead"
    msg["From"] = EMAIL
    msg["To"] = RECIPIENT

    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
            server.login(EMAIL, PASSWORD)
            server.send_message(msg)

    except (OSError, smtplib.SMTPException) as exc:
        return {
            "sent": False,
            "reason": str(exc),
        }

    return {"sent": True}