# AI Assistant

A landing site for a personal AI assistant product, with a **real, working chat widget** built in — manage tasks, reminders, and calendars with a simple chat.

## Live demo

[https://my-ai-assistant-site.vercel.app](https://my-ai-assistant-site.vercel.app)

Click "Start Chatting Now" or the floating chat button (bottom-right) to talk to the assistant directly on the site.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for section animations
- [react-icons](https://react-icons.github.io/react-icons/)
- A [Groq](https://console.groq.com)-backed chat API route (`src/app/api/chat/route.ts`)

## The chat assistant

The floating chat widget (`src/components/ChatWidget.tsx`) talks to `POST /api/chat`,
a Next.js server route that calls Groq's Chat Completions API (OpenAI-compatible
request/response shape, just a different host) with a short-term per-session
conversation history (kept in the browser tab, not persisted server-side).

Groq runs fast open models (OpenAI's open-weight GPT-OSS-20B by default) and has a genuinely free tier —
no payment method required to get an API key.

**To make chat replies actually work**, set an environment variable in the Vercel
project (Project Settings → Environment Variables):

- `GROQ_API_KEY` — required. Sign up free at [console.groq.com](https://console.groq.com/keys) (no credit card needed) and create an API key.
- `GROQ_MODEL` — optional, defaults to `openai/gpt-oss-20b`. Groq's model lineup changes over time and the docs don't always match what's actually enabled per account — if you switch models and get a 404 `model_not_found`, call `GET https://api.groq.com/openai/v1/models` with your key to see what's really available.
- `CHAT_SYSTEM_PROMPT` — optional, overrides the assistant's persona/instructions.

Without `GROQ_API_KEY` set, the widget still works but replies with a clear
"chat is not configured yet" message instead of crashing.

There's also a secondary WhatsApp link in the hero ("or message us on WhatsApp") going
to a separate Twilio-based bot backend in [`whatsapp-bot/`](whatsapp-bot) — see that
folder's own README for its (more involved) setup.

## Pages

- `/` — hero, chat widget, feature highlights
- `/about`, `/features`, `/pricing`, `/faq`, `/contact`
- `/privacy`, `/terms`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `GROQ_API_KEY` in a local `.env.local` file to test real chat replies.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Deployment

Deployed on [Vercel](https://vercel.com) — every push to `main` redeploys automatically.
