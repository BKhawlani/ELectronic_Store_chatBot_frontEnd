"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { useChatStore } from "@/store/chatStore";
import { Send } from "lucide-react";

const C = {
  navy:        "#0A192F",
  navyLight:   "#112240",
  navyLighter: "#1D3461",
  cyan:        "#64FFDA",
  slatePro:    "#8892B0",
  slateLight:  "#CCD6F6",
};

export default function ChatInput() {
  const [input, setInput] = useState("");
  const [focused, setFocused] = useState(false);
  const { sendMessage, isLoading, activeSessionId, createSession } =
    useChatStore();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = async () => {
    const content = input.trim();
    if (!content || isLoading) return;
    if (!activeSessionId) createSession();
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    await sendMessage(content);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  };

  return (
    <div
      style={{
        padding:         "16px",
        borderTop:       `1px solid ${C.navyLighter}`,
        backgroundColor: C.navyLight,
      }}
    >
      <div
        style={{
          display:         "flex",
          alignItems:      "flex-end",
          gap:             "12px",
          backgroundColor: C.navy,
          borderRadius:    "16px",
          border:          `1px solid ${focused ? C.cyan : C.navyLighter}`,
          padding:         "12px 16px",
          transition:      "border-color 0.2s",
        }}
      >
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Ask anything... (Enter to send, Shift+Enter for new line)"
          rows={1}
          disabled={isLoading}
          style={{
            flex:            1,
            background:      "transparent",
            border:          "none",
            outline:         "none",
            color:           C.slateLight,
            fontSize:        "14px",
            resize:          "none",
            lineHeight:      "1.6",
            fontFamily:      "Inter, system-ui, sans-serif",
            maxHeight:       "160px",
            opacity:         isLoading ? 0.5 : 1,
          }}
        />

        <button
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          style={{
            width:           "34px",
            height:          "34px",
            borderRadius:    "10px",
            backgroundColor: !input.trim() || isLoading ? C.navyLighter : C.cyan,
            border:          "none",
            cursor:          !input.trim() || isLoading ? "not-allowed" : "pointer",
            display:         "flex",
            alignItems:      "center",
            justifyContent:  "center",
            flexShrink:      0,
            transition:      "background-color 0.2s",
          }}
        >
          <Send size={15} color={!input.trim() || isLoading ? C.slatePro : C.navy} />
        </button>
      </div>

      <p style={{ textAlign: "center", color: C.slatePro, fontSize: "10px", marginTop: "8px" }}>
        Pro4 Automation AI · developed by Eng/Bashar Alkhawlani 
      </p>
    </div>
  );
}