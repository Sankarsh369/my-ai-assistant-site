import { NextResponse } from 'next/server';

// Temporary diagnostic route: lists the model IDs actually available to
// this account's GROQ_API_KEY, to debug a model_not_found mismatch against
// Groq's own docs. Safe to expose - it never returns the key itself, only
// the model id list. Remove once the default model is confirmed working.
export const runtime = 'nodejs';

export async function GET() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'GROQ_API_KEY not set' }, { status: 503 });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    const data = await response.json();
    return NextResponse.json({ status: response.status, data });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
