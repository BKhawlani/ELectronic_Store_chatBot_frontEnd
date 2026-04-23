"use client";

import { useEffect, useRef, useMemo } from "react";
import { useChatStore } from "@/store/chatStore";
import { Bot, User, AlertCircle, Loader2 } from "lucide-react";

const C = {
  navy:        "#0A192F",
  navyLight:   "#112240",
  navyLighter: "#1D3461",
  cyan:        "#64FFDA",
  slatePro:    "#8892B0",
  slateLight:  "#CCD6F6",
};

export default function ChatWindow() {
  const { sessions, activeSessionId, isLoading, error, clearError } =
    useChatStore();
  const bottomRef = useRef<HTMLDivElement>(null);
  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId),
    [sessions, activeSessionId]
  );
  const messages = useMemo(
    () => activeSession?.messages ?? [],
    [activeSession]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  if (!activeSessionId) {
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px" }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "16px", backgroundColor: C.navyLight, border: `1px solid ${C.navyLighter}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bot size={32} color={C.cyan} />
        </div>
        <div style={{ textAlign: "center" }}>
          <h2 style={{ color: C.slateLight, fontSize: "20px", fontWeight: 600, marginBottom: "8px" }}>
            Pro4 Automation AI
          </h2>
          <p style={{ color: C.slatePro, fontSize: "14px", maxWidth: "340px" }}>
            Your intelligent assistant for product recommendations, support, and more.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

      {/* Error Banner */}
      {error && (
        <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "12px 16px", backgroundColor: "rgba(127,29,29,0.3)", borderBottom: "1px solid #7f1d1d", color: "#fca5a5", fontSize: "13px" }}>
          <AlertCircle size={15} />
          <span style={{ flex: 1 }}>{error}</span>
          <button onClick={clearError} style={{ background: "none", border: "none", cursor: "pointer", color: "#f87171", fontSize: "12px", textDecoration: "underline" }}>
            Dismiss
          </button>
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 16px", display: "flex", flexDirection: "column", gap: "24px" }}>

        {messages.length === 0 && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px" }}>
            <Bot size={40} color={C.navyLighter} />
            <p style={{ color: C.slatePro, fontSize: "14px" }}>
              Send a message to start the conversation
            </p>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display:        "flex",
              flexDirection:  msg.role === "user" ? "row-reverse" : "row",
              gap:            "12px",
              alignItems:     "flex-start",
            }}
          >
            {/* Avatar */}
            <div
              style={{
                width:           "32px",
                height:          "32px",
                borderRadius:    "50%",
                flexShrink:      0,
                display:         "flex",
                alignItems:      "center",
                justifyContent:  "center",
                backgroundColor: msg.role === "user" ? C.navyLighter : C.cyan,
                color:           msg.role === "user" ? C.cyan : C.navy,
              }}
            >
              {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
            </div>

            {/* Bubble */}
            <div
              style={{
                maxWidth:        "75%",
                padding:         "12px 16px",
                fontSize:        "14px",
                lineHeight:      "1.6",
                color:           C.slateLight,
                backgroundColor: msg.role === "user" ? C.navyLight : C.navy,
                border:          `1px solid ${C.navyLighter}`,
                borderRadius:    msg.role === "user"
                  ? "16px 16px 4px 16px"
                  : "16px 16px 16px 4px",
              }}
            >
              <p style={{ whiteSpace: "pre-wrap", margin: 0 }}>{msg.content}</p>
              <p style={{ fontSize: "10px", color: C.slatePro, marginTop: "6px" }}>
                {new Date(msg.createdAt).toLocaleTimeString([], {
                  hour:   "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
            <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: C.cyan, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Bot size={14} color={C.navy} />
            </div>
            <div style={{ padding: "12px 16px", backgroundColor: C.navy, border: `1px solid ${C.navyLighter}`, borderRadius: "16px 16px 16px 4px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Loader2 size={14} color={C.cyan} style={{ animation: "spin 1s linear infinite" }} />
              <span style={{ color: C.slatePro, fontSize: "14px" }}>Thinking...</span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}