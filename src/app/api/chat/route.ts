import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
const SYSTEM_PROMPT =
  process.env.CHAT_SYSTEM_PROMPT ||
  "You are the AI assistant for this product's landing page - a personal assistant that helps people manage tasks, reminders, and their calendar. Keep replies short and conversational, a few sentences at most. Use plain text only, no markdown.";

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_TURNS = 12;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Chat is not configured yet. Set GROQ_API_KEY on the server.' },
      { status: 503 }
    );
  }

  let body: { message?: unknown; history?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!message) {
    return NextResponse.json({ error: 'Message cannot be empty.' }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json({ error: 'Message is too long.' }, { status: 400 });
  }

  const rawHistory = Array.isArray(body.history) ? body.history : [];
  const history: ChatMessage[] = rawHistory
    .filter(
      (item): item is ChatMessage =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.content === 'string'
    )
    .slice(-MAX_HISTORY_TURNS * 2);

  const messages = [
    { role: 'system' as const, content: SYSTEM_PROMPT },
    ...history,
    { role: 'user' as const, content: message },
  ];

  try {
    // Groq's API is OpenAI-compatible (same request/response shape), just a
    // different base URL - it has a genuinely free tier (no payment method
    // required to get an API key), running fast open models like Llama 3.3.
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error('Groq API error:', response.status, errorBody);
      return NextResponse.json(
        { error: "Sorry, I'm having trouble thinking right now. Please try again in a moment." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply: string = data?.choices?.[0]?.message?.content?.trim() || "Sorry, I didn't catch that.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat request failed:', error);
    return NextResponse.json(
      { error: "Sorry, I'm having trouble thinking right now. Please try again in a moment." },
      { status: 502 }
    );
  }
}
