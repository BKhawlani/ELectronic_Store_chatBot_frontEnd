const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export interface User {
  id:    string;
  name:  string;
  email: string;
  role:  string;
  plan:  string;
}

export interface AuthResponse {
  status: string;
  token:  string;
  user:   User;
}

export interface ChatMessage {
  id:        string;
  role:      string;
  content:   string;
  metadata:  Record<string, string> | null;
  createdAt: string;
}

export interface ChatSession {
  id:        string;
  title:     string;
  userId:    string;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  messages:  ChatMessage[];
}

export interface SendMessageResponse {
  status:     string;
  message:    ChatMessage;
  query_type: string;
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  let token: string | null = null;

  if (typeof window !== "undefined") {
    token = localStorage.getItem("pro4_token");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const extraHeaders = (options.headers as Record<string, string>) || {};

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: { ...headers, ...extraHeaders },
  });

  const data = await res.json() as T;

  if (!res.ok) {
    const errData = data as { message?: string };
    throw new Error(errData.message || "Something went wrong");
  }

  return data;
}

export const api = {
  register: (name: string, email: string, password: string) =>
    request<AuthResponse>("/api/auth/register", {
      method: "POST",
      body:   JSON.stringify({ name, email, password }),
    }),

  login: (email: string, password: string) =>
    request<AuthResponse>("/api/auth/login", {
      method: "POST",
      body:   JSON.stringify({ email, password }),
    }),

  guestLogin: () =>
    request<AuthResponse>("/api/auth/guest", {
      method: "POST",
    }),

  me: () =>
    request<{ status: string; user: User }>("/api/auth/me"),

  getSessions: () =>
    request<{ status: string; sessions: ChatSession[] }>("/api/chat/sessions"),

  createSession: (title?: string) =>
    request<{ status: string; session: ChatSession }>("/api/chat/sessions", {
      method: "POST",
      body:   JSON.stringify({ title: title ?? "New Chat" }),
    }),

  deleteSession: (id: string) =>
    request<{ status: string }>(`/api/chat/sessions/${id}`, {
      method: "DELETE",
    }),

  getMessages: (sessionId: string) =>
    request<{ status: string; messages: ChatMessage[] }>(
      `/api/chat/sessions/${sessionId}/messages`
    ),

sendMessage: (
    sessionId:        string,
    userContent:      string,
    assistantContent: string,
    queryType:        string
  ) =>
    request<{ status: string; message: ChatMessage }>(
      `/api/chat/sessions/${sessionId}/messages`,
      {
        method: "POST",
        body:   JSON.stringify({
          userContent,
          assistantContent,
          queryType,
        }),
      }
    ),
};