const AI_URL = process.env.NEXT_PUBLIC_AI_URL ?? "";

if (!AI_URL) {
  console.warn("⚠️ NEXT_PUBLIC_AI_URL is not set in .env.local");
}

export interface Message {
  id:        string;
  role:      "user" | "assistant";
  content:   string;
  timestamp: Date;
}

export interface AIResponse {
  response:   string;
  query_type: "product" | "general";
}

export async function sendMessageToAI(
  userId: string,
  message: string
): Promise<AIResponse> {
  const url = `${AI_URL}`;

  console.log("🤖 Sending to AI:", url);

  const res = await fetch(url, {
    method:  "POST",
    headers: {
      "Content-Type":               "application/json",
      "ngrok-skip-browser-warning": "true",
    },
    body: JSON.stringify({ user_id: userId, message }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`AI Error ${res.status}: ${err}`);
  }

  return res.json();
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}