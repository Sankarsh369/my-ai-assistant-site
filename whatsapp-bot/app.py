"""WhatsApp AI assistant backend.

Receives inbound WhatsApp messages via a Twilio Sandbox webhook, sends
them (with a little short-term memory) to an OpenAI chat model, and
replies with TwiML so Twilio relays the answer back over WhatsApp.

Required environment variables:
  OPENAI_API_KEY     - from https://platform.openai.com/api-keys

Optional:
  TWILIO_AUTH_TOKEN  - if set, incoming webhook requests are verified
                       against Twilio's X-Twilio-Signature header so
                       random POSTs to /webhook can't fake messages.
  OPENAI_MODEL        - defaults to "gpt-4o-mini".
  SYSTEM_PROMPT        - overrides the assistant's persona/instructions.
  HISTORY_LIMIT        - how many past turns to keep per user (default 10).
"""

import logging
import os
from collections import defaultdict, deque
from xml.sax.saxutils import escape

from flask import Flask, request, Response
from openai import OpenAI

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)

OPENAI_MODEL = os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
HISTORY_LIMIT = int(os.environ.get("HISTORY_LIMIT", "10"))
SYSTEM_PROMPT = os.environ.get(
    "SYSTEM_PROMPT",
    "You are a helpful personal assistant chatting with the user over WhatsApp. "
    "Help them manage tasks, reminders, and their schedule. Keep replies short "
    "and conversational - a few sentences at most, since this is a chat app, "
    "not email. Use plain text only, no markdown formatting.",
)

_openai_client = None


def get_openai_client():
    global _openai_client
    if _openai_client is None:
        api_key = os.environ.get("OPENAI_API_KEY")
        if not api_key:
            raise RuntimeError("OPENAI_API_KEY is not set")
        _openai_client = OpenAI(api_key=api_key)
    return _openai_client


# Per-sender conversation history, kept in memory only. Resets on deploy/restart
# and is not shared across multiple server instances - fine for a demo, not a
# substitute for a real database if this needs to survive restarts.
conversations = defaultdict(lambda: deque(maxlen=HISTORY_LIMIT * 2))


def build_twiml_reply(message_text):
    return (
        '<?xml version="1.0" encoding="UTF-8"?>'
        f"<Response><Message>{escape(message_text)}</Message></Response>"
    )


def verify_twilio_signature():
    """Best-effort request verification. No-ops if TWILIO_AUTH_TOKEN isn't set,
    so the bot still works before you've wired that env var - but you should
    set it before relying on this in anything beyond a personal demo."""
    auth_token = os.environ.get("TWILIO_AUTH_TOKEN")
    if not auth_token:
        return True

    from twilio.request_validator import RequestValidator

    validator = RequestValidator(auth_token)
    signature = request.headers.get("X-Twilio-Signature", "")
    url = request.url
    return validator.validate(url, request.form, signature)


@app.route("/", methods=["GET"])
def index():
    return {
        "status": "ok",
        "service": "whatsapp-ai-assistant-backend",
        "webhook": "/webhook",
    }


@app.route("/health", methods=["GET"])
def health():
    return {"status": "ok", "openai_key_configured": bool(os.environ.get("OPENAI_API_KEY"))}


@app.route("/webhook", methods=["POST"])
def webhook():
    if not verify_twilio_signature():
        logger.warning("Rejected webhook request with invalid Twilio signature")
        return Response(status=403)

    incoming_message = request.form.get("Body", "").strip()
    sender = request.form.get("From", "unknown")

    if not incoming_message:
        return Response(build_twiml_reply("I didn't catch a message there - try again?"), mimetype="text/xml")

    history = conversations[sender]
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages.extend(history)
    messages.append({"role": "user", "content": incoming_message})

    try:
        client = get_openai_client()
        completion = client.chat.completions.create(
            model=OPENAI_MODEL,
            messages=messages,
            max_tokens=300,
        )
        reply_text = completion.choices[0].message.content.strip()
    except Exception:
        logger.exception("OpenAI call failed for sender %s", sender)
        reply_text = "Sorry, I'm having trouble thinking right now. Please try again in a moment."
    else:
        history.append({"role": "user", "content": incoming_message})
        history.append({"role": "assistant", "content": reply_text})

    return Response(build_twiml_reply(reply_text), mimetype="text/xml")


if __name__ == "__main__":
    debug_mode = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=debug_mode)
