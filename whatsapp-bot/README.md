# WhatsApp AI assistant backend

A small Flask webhook that turns Twilio's WhatsApp Sandbox into a real,
talking AI assistant: incoming WhatsApp messages are sent to an OpenAI
chat model (with a little short-term memory per sender) and the reply
is sent back over WhatsApp automatically.

This is the backend for the [my-ai-assistant-site](../) landing page's
"Start Chatting Now" button.

## How it works

```
WhatsApp user  →  Twilio Sandbox number  →  POST /webhook  →  OpenAI  →  TwiML reply  →  Twilio  →  WhatsApp user
```

## One-time setup (you need to do this part — it needs your own accounts)

1. **Twilio account + WhatsApp Sandbox**
   - Sign up at [twilio.com/try-twilio](https://www.twilio.com/try-twilio) (free).
   - In the Twilio Console, go to **Messaging → Try it out → Send a WhatsApp message** to activate your sandbox. You'll get a Twilio WhatsApp number and a join code like `join some-word`.
   - From your own phone's WhatsApp, send that join code to the sandbox number once. Anyone who wants to talk to the bot has to do this same join step (that's the sandbox's one limitation vs. a production Meta WhatsApp number).
   - Grab your **Account SID** and **Auth Token** from the Twilio Console dashboard.

2. **OpenAI API key**
   - Create one at [platform.openai.com/api-keys](https://platform.openai.com/api-keys).

3. **Deploy this folder** (already done if you're reading this after I set it up) and set these environment variables on the host:
   - `OPENAI_API_KEY` — required.
   - `TWILIO_AUTH_TOKEN` — optional but recommended; without it, anyone who finds the webhook URL could POST fake messages to it.
   - `OPENAI_MODEL` — optional, defaults to `gpt-4o-mini`.
   - `SYSTEM_PROMPT` — optional, override the assistant's persona.

4. **Point the sandbox at your deployed webhook**: in the Twilio Console's WhatsApp Sandbox settings, set "WHEN A MESSAGE COMES IN" to:
   ```
   https://<your-deployed-url>/webhook
   ```
   Method: `HTTP POST`.

That's it — message the sandbox number from WhatsApp and the bot replies.

## Local development

```bash
python -m venv .venv
.venv/bin/activate         # or .venv\Scripts\activate on Windows
pip install -r requirements.txt
export OPENAI_API_KEY=sk-...
python app.py
```

Use a tool like [ngrok](https://ngrok.com) to expose `localhost:5000` to the internet so Twilio's sandbox can reach it while developing:

```bash
ngrok http 5000
```

Then set the sandbox webhook to the ngrok URL + `/webhook`.

## Notes and limitations

- Conversation history is kept **in memory only** — it resets on every restart/redeploy and isn't shared if you scale to multiple server instances. Fine for a demo; swap in a real database (Redis, Postgres) if this needs to be durable.
- The Twilio Sandbox requires each user to send a join code once, and Twilio's sandbox is meant for development/testing, not production traffic. To remove that limitation, apply for a production WhatsApp sender in the Twilio Console (or use the Meta WhatsApp Cloud API directly), which requires business verification.
- `debug` mode is off by default; only enable `FLASK_DEBUG=true` for local development, never on a public deployment.
