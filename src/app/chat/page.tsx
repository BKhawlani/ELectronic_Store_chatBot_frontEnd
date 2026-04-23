"use client";

import { useEffect, useRef } from "react";
import AuthGuard from "@/components/AuthGuard";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";
import { useChatStore } from "@/store/chatStore";

const C = { navy: "#0A192F", navyLight: "#112240", navyLighter: "#1D3461" };

export default function ChatPage() {
  const { loadSessions, createSession, activeSessionId } = useChatStore();
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    const init = async () => {
      await loadSessions();
      if (!activeSessionId) {
        await createSession();
      }
    };
    init();
  }, []);

  return (
    <AuthGuard>
      <main style={{ display: "flex", height: "100vh", width: "100vw", backgroundColor: C.navy, overflow: "hidden" }}>
        <Sidebar />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, overflow: "hidden" }}>
          <ChatWindow />
          <ChatInput />
        </div>
      </main>
    </AuthGuard>
  );
}