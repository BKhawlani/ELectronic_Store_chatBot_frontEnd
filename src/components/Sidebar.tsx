"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useChatStore } from "@/store/chatStore";
import { useAuthStore } from "@/store/authStore";
import { MessageSquare, Plus, Trash2, Bot, LogOut, User } from "lucide-react";

const C = {
  navy:        "#0A192F",
  navyLight:   "#112240",
  navyLighter: "#1D3461",
  cyan:        "#64FFDA",
  slatePro:    "#8892B0",
  slateLight:  "#CCD6F6",
};

export default function Sidebar() {
  const {
    sessions,
    activeSessionId,
    isLoadingSessions,
    createSession,
    setActiveSession,
    deleteSession,
    loadSessions,
  } = useChatStore();

  const { user, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const handleNewChat = async () => {
    await createSession();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", width: "260px", minWidth: "260px", height: "100%", backgroundColor: C.navyLight, borderRight: `1px solid ${C.navyLighter}` }}>

      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "20px 16px", borderBottom: `1px solid ${C.navyLighter}` }}>
        <div style={{ width: "36px", height: "36px", borderRadius: "10px", backgroundColor: C.cyan, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Bot size={18} color={C.navy} />
        </div>
        <div>
          <p style={{ color: C.slateLight, fontSize: "14px", fontWeight: 600, letterSpacing: "0.05em", margin: 0 }}>PRO4</p>
          <p style={{ color: C.slatePro, fontSize: "11px", margin: 0 }}>Automation AI</p>
        </div>
      </div>

      {/* New Chat */}
      <div style={{ padding: "12px" }}>
        <button
          onClick={handleNewChat}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", borderRadius: "8px", border: `1px dashed ${C.navyLighter}`, backgroundColor: "transparent", color: C.slatePro, fontSize: "13px", cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={(e) => { (e.currentTarget).style.borderColor = C.cyan; (e.currentTarget).style.color = C.cyan; }}
          onMouseLeave={(e) => { (e.currentTarget).style.borderColor = C.navyLighter; (e.currentTarget).style.color = C.slatePro; }}
        >
          <Plus size={15} />
          New Chat
        </button>
      </div>

      {/* Sessions */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 8px" }}>
        {isLoadingSessions && (
          <p style={{ color: C.slatePro, fontSize: "12px", textAlign: "center", marginTop: "20px" }}>
            Loading chats...
          </p>
        )}

        {!isLoadingSessions && sessions.length === 0 && (
          <p style={{ color: C.slatePro, fontSize: "12px", textAlign: "center", marginTop: "24px", padding: "0 16px" }}>
            No chats yet. Start a new conversation!
          </p>
        )}

        {sessions.map((session) => {
          const isActive = activeSessionId === session.id;
          return (
            <div
              key={session.id}
              onClick={() => setActiveSession(session.id)}
              style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 12px", borderRadius: "8px", cursor: "pointer", marginBottom: "4px", backgroundColor: isActive ? C.navy : "transparent", color: isActive ? C.cyan : C.slatePro, transition: "all 0.15s" }}
              onMouseEnter={(e) => { if (!isActive) { (e.currentTarget as HTMLDivElement).style.backgroundColor = C.navy; (e.currentTarget as HTMLDivElement).style.color = C.slateLight; }}}
              onMouseLeave={(e) => { if (!isActive) { (e.currentTarget as HTMLDivElement).style.backgroundColor = "transparent"; (e.currentTarget as HTMLDivElement).style.color = C.slatePro; }}}
            >
              <MessageSquare size={14} style={{ flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: "12px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {session.title}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); deleteSession(session.id); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: C.slatePro, padding: "2px", display: "flex", alignItems: "center", opacity: 0, transition: "opacity 0.15s" }}
                onMouseEnter={(e) => { (e.currentTarget).style.opacity = "1"; (e.currentTarget).style.color = "#f87171"; }}
                onMouseLeave={(e) => { (e.currentTarget).style.opacity = "0"; (e.currentTarget).style.color = C.slatePro; }}
              >
                <Trash2 size={13} />
              </button>
            </div>
          );
        })}
      </div>

      {/* User Footer */}
      <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.navyLighter}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "32px", height: "32px", borderRadius: "50%", backgroundColor: C.navyLighter, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <User size={15} color={C.cyan} />
          </div>
          <div style={{ flex: 1, overflow: "hidden" }}>
            <p style={{ color: C.slateLight, fontSize: "12px", fontWeight: 500, margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.name || "User"}
            </p>
            <p style={{ color: C.slatePro, fontSize: "10px", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {user?.email || ""}
            </p>
          </div>
          <button
            onClick={handleLogout}
            title="Logout"
            style={{ background: "none", border: "none", cursor: "pointer", color: C.slatePro, padding: "4px", display: "flex", alignItems: "center", borderRadius: "4px", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget).style.color = "#f87171"}
            onMouseLeave={(e) => (e.currentTarget).style.color = C.slatePro}
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}