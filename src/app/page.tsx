"use client";

import { useEffect, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import ChatWindow from "@/components/ChatWindow";
import ChatInput from "@/components/ChatInput";
import { useChatStore } from "@/store/chatStore";
import { api } from "@/lib/api";

export default function Home() {
  const { createSession, activeSessionId, loadSessions } = useChatStore();
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;

    const initializeApp = async () => {
      // Check if token exists, if not login as guest
      const token = localStorage.getItem("pro4_token");
      if (!token) {
        try {
          const response = await api.guestLogin();
          localStorage.setItem("pro4_token", response.token);
        } catch (err) {
          console.error("Guest login failed:", err);
        }
      }

      // Load sessions and create a new one if needed
      await loadSessions();
      if (!activeSessionId) {
        await createSession();
      }
    };

    initializeApp();
  }, []);

  return (
    <main
      style={{
        display:         "flex",
        height:          "100vh",
        width:           "100vw",
        backgroundColor: "#0A192F",
        overflow:        "hidden",
      }}
    >
      <Sidebar />
      <div
        style={{
          display:        "flex",
          flexDirection:  "column",
          flex:           1,
          overflow:       "hidden",
        }}
      >
        <ChatWindow />
        <ChatInput />
      </div>
    </main>
  );
}