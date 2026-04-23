import { create } from "zustand";
import { api, User } from "@/lib/api";

interface AuthStore {
  user:          User | null;
  token:         string | null;
  isLoading:     boolean;
  error:         string | null;
  isInitialized: boolean;

  login:       (email: string, password: string) => Promise<void>;
  register:    (name: string, email: string, password: string) => Promise<void>;
  logout:      () => void;
  initialize:  () => Promise<void>;
  clearError:  () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user:          null,
  token:         null,
  isLoading:     false,
  error:         null,
  isInitialized: false,

  initialize: async () => {
    if (typeof window === "undefined") {
      set({ isInitialized: true });
      return;
    }

    const token = localStorage.getItem("pro4_token");
    if (!token) {
      set({ isInitialized: true });
      return;
    }

    try {
      const res = await api.me();
      set({ user: res.user, token, isInitialized: true });
    } catch {
      localStorage.removeItem("pro4_token");
      set({ user: null, token: null, isInitialized: true });
    }
  },

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.login(email, password);
      localStorage.setItem("pro4_token", res.token);
      set({ user: res.user, token: res.token, isLoading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Login failed";
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const res = await api.register(name, email, password);
      localStorage.setItem("pro4_token", res.token);
      set({ user: res.user, token: res.token, isLoading: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registration failed";
      set({ error: message, isLoading: false });
      throw err;
    }
  },

  logout: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("pro4_token");
    }
    set({ user: null, token: null });
  },

  clearError: () => set({ error: null }),
}));