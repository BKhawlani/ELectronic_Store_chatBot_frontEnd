import { create } from "zustand";
import { api, ChatSession, ChatMessage } from "@/lib/api";
import { sendMessageToAI, generateId } from "@/lib/ai";

export interface Message {
  id:        string;
  role:      "user" | "assistant";
  content:   string;
  createdAt: string;
}

interface ChatStore {
  sessions:          ChatSession[];
  activeSessionId:   string | null;
  isLoading:         boolean;
  isLoadingSessions: boolean;
  error:             string | null;

  loadSessions:     () => Promise<void>;
  createSession:    () => Promise<string>;
  setActiveSession: (id: string) => Promise<void>;
  sendMessage:      (content: string) => Promise<void>;
  deleteSession:    (id: string) => Promise<void>;
  clearSession:     () => void;
  clearError:       () => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  sessions:          [],
  activeSessionId:   null,
  isLoading:         false,
  isLoadingSessions: false,
  error:             null,

  loadSessions: async () => {
    set({ isLoadingSessions: true });
    try {
      const res = await api.getSessions();
      set({ sessions: res.sessions, isLoadingSessions: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load sessions";
      set({ error: message, isLoadingSessions: false });
    }
  },

  createSession: async () => {
    try {
      const res = await api.createSession();
      const newSession = res.session;
      set((state) => ({
        sessions:        [newSession, ...state.sessions],
        activeSessionId: newSession.id,
      }));
      return newSession.id;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to create session";
      set({ error: message });
      throw err;
    }
  },

  setActiveSession: async (id) => {
    set({ activeSessionId: id, isLoading: true });
    try {
      const res = await api.getMessages(id);
      set((state) => ({
        sessions: state.sessions.map((s) =>
          s.id === id ? { ...s, messages: res.messages } : s
        ),
        isLoading: false,
      }));
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to load messages";
      set({ error: message, isLoading: false });
    }
  },

  sendMessage: async (content) => {
    const { activeSessionId, sessions } = get();
    if (!activeSessionId) return;

    const activeSession = sessions.find((s) => s.id === activeSessionId);
    if (!activeSession) return;

    const tempUserMsg: ChatMessage = {
      id:        generateId(),
      role:      "user",
      content,
      metadata:  null,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      sessions: state.sessions.map((s) =>
        s.id === activeSessionId
          ? { ...s, messages: [...s.messages, tempUserMsg] }
          : s
      ),
      isLoading: true,
      error:     null,
    }));

    try {
      // 1. Call AI directly via ngrok from frontend
      const aiResponse = await sendMessageToAI(activeSessionId, content);

      // 2. Save both messages to DB via Node.js API
      await api.sendMessage(
        activeSessionId,
        content,
        aiResponse.response,
        aiResponse.query_type
      );

      // 3. Show assistant reply
      const assistantMessage: ChatMessage = {
        id:        generateId(),
        role:      "assistant",
        content:   aiResponse.response,
        metadata:  null,
        createdAt: new Date().toISOString(),
      };

      set((state) => ({
        sessions: state.sessions.map((s) =>
          s.id === activeSessionId
            ? {
                ...s,
                messages: [...s.messages, assistantMessage],
                title:
                  s.title === "New Chat"
                    ? content.length > 40
                      ? content.substring(0, 40) + "..."
                      : content
                    : s.title,
              }
            : s
        ),
        isLoading: false,
      }));
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to send message";
      set({ error: message, isLoading: false });
    }
  },

  deleteSession: async (id) => {
    try {
      await api.deleteSession(id);
      set((state) => {
        const remaining = state.sessions.filter((s) => s.id !== id);
        return {
          sessions:        remaining,
          activeSessionId:
            state.activeSessionId === id
              ? remaining[0]?.id ?? null
              : state.activeSessionId,
        };
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to delete session";
      set({ error: message });
    }
  },

  clearSession: () => set({ activeSessionId: null }),
  clearError:   () => set({ error: null }),
}));