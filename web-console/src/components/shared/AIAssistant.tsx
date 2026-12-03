import React, { useState, useRef, useEffect } from "react";
import { useAppStore } from "../../store/appStore";
import { chatWithAssistant, ChatMessage } from "../../utils/gemini";
import { fmtTime } from "../../utils/helpers";

function buildContext(store: ReturnType<typeof useAppStore.getState>): string {
  const { currentUser, attendanceToday, workRecords, tasks, leaveBalance, leaveRequests, dashboardStats, activeRole } = store;
  const done = workRecords.filter(w => w.status === "done").length;
  const pending = workRecords.filter(w => w.status === "pending").length;
  const myTasks = tasks.filter(t => t.assignedTo === currentUser.id);
  const pendingLeave = leaveRequests.filter(l => l.status === "pending" && (l.userId === currentUser.id || activeRole !== "worker"));

  return `
CURRENT USER: ${currentUser.name}, Role: ${currentUser.role}, Department: ${currentUser.department}
TODAY ATTENDANCE: Status=${attendanceToday.status}, Hours worked=${attendanceToday.totalHours}h, Logs=${attendanceToday.logs.length} punches
WORK RECORDS TODAY: ${done} done, ${pending} pending, ${workRecords.length} total assigned
TASKS: ${myTasks.filter(t=>t.status!=="done").length} pending, ${myTasks.filter(t=>t.priority==="urgent"&&t.status!=="done").length} urgent
LEAVE BALANCE: Casual=${leaveBalance.casual}, Sick=${leaveBalance.sick}, Earned=${leaveBalance.earned}, CompOff=${leaveBalance.comp_off}
PENDING LEAVE REQUESTS: ${pendingLeave.length}
${activeRole !== "worker" ? `DASHBOARD: ${dashboardStats.presentToday}/${dashboardStats.totalStaff} present, Coverage=${dashboardStats.coveragePercent}%, Open issues=${dashboardStats.openIssues}` : ""}
TODAY DATE: ${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
`.trim();
}

interface Msg { id: string; role: "user" | "model"; text: string; ts: Date; }

export const AIAssistant: React.FC = () => {
  const store = useAppStore();
  const { currentUser } = store;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { id: "0", role: "model", text: `Namaste ${currentUser.name.split(" ")[0]}! 👋\nI'm your UniWork Assistant. Ask me anything:\n• "What are my tasks today?"\n• "How many leaves do I have?"\n• "Who is absent today?"`, ts: new Date() }
  ]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");

    const userMsg: Msg = { id: Date.now().toString(), role: "user", text, ts: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const history: ChatMessage[] = messages.map(m => ({ role: m.role, text: m.text }));
      const context = buildContext(useAppStore.getState());
      const reply = await chatWithAssistant(history, text, context);
      setMessages(prev => [...prev, { id: Date.now().toString() + "r", role: "model", text: reply, ts: new Date() }]);
    } catch (e: any) {
      setMessages(prev => [...prev, { id: "err", role: "model", text: "Sorry, I could not reach the AI service right now. Please try again.", ts: new Date() }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const suggestions = ["What are my tasks today?", "How many leaves do I have?", "Any urgent issues?"];

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          position: "fixed", bottom: 88, right: 20, width: 56, height: 56,
          borderRadius: "50%", border: "none", cursor: "pointer", zIndex: 500,
          background: "linear-gradient(135deg, #1a73e8 0%, #7c4dff 100%)",
          color: "#fff", boxShadow: "0 4px 16px rgba(26,115,232,.45)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, transition: "transform .2s",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
        }}
        title="AI Assistant"
      >
        <span className="material-icons-round">{open ? "close" : "auto_awesome"}</span>
      </button>

      {/* Chat panel */}
      {open && (
        <div style={{
          position: "fixed", bottom: 156, right: 20, width: 360, maxWidth: "calc(100vw - 32px)",
          background: "var(--surface)", borderRadius: 16, boxShadow: "0 8px 32px rgba(0,0,0,.18)",
          border: "1px solid var(--border)", zIndex: 499, display: "flex", flexDirection: "column",
          maxHeight: "70dvh",
        }}>
          {/* Header */}
          <div style={{
            padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex",
            alignItems: "center", gap: 10, background: "linear-gradient(135deg, #1a73e8 0%, #7c4dff 100%)",
            borderRadius: "16px 16px 0 0",
          }}>
            <span className="material-icons-round" style={{ color: "#fff", fontSize: 22 }}>auto_awesome</span>
            <div>
              <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>UniWork Assistant</div>
              <div style={{ color: "rgba(255,255,255,.75)", fontSize: 12 }}>Powered by Gemini AI</div>
            </div>
            <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: "50%", background: "#a8f0c6" }} title="Online" />
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 10 }}>
            {messages.map(msg => (
              <div key={msg.id} style={{
                display: "flex", flexDirection: msg.role === "user" ? "row-reverse" : "row",
                alignItems: "flex-end", gap: 8,
              }}>
                {msg.role === "model" && (
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#1a73e8,#7c4dff)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <span className="material-icons-round" style={{ fontSize: 14, color: "#fff" }}>auto_awesome</span>
                  </div>
                )}
                <div style={{
                  maxWidth: "80%", padding: "9px 13px", borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                  background: msg.role === "user" ? "var(--brand)" : "var(--surface2)",
                  color: msg.role === "user" ? "#fff" : "var(--text)",
                  fontSize: 13.5, lineHeight: 1.5, whiteSpace: "pre-wrap",
                }}>
                  {msg.text}
                  <div style={{ fontSize: 10, opacity: .6, marginTop: 3, textAlign: msg.role === "user" ? "right" : "left" }}>
                    {fmtTime(msg.ts.toISOString())}
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#1a73e8,#7c4dff)", display: "grid", placeItems: "center" }}>
                  <span className="material-icons-round" style={{ fontSize: 14, color: "#fff" }}>auto_awesome</span>
                </div>
                <div style={{ background: "var(--surface2)", borderRadius: "16px 16px 16px 4px", padding: "10px 14px", display: "flex", gap: 4 }}>
                  {[0,1,2].map(i => (
                    <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--brand)", animation: `bounce 1.2s ${i*0.2}s infinite` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div style={{ padding: "0 12px 8px", display: "flex", gap: 6, flexWrap: "wrap" }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => { setInput(s); }}
                  style={{ background: "var(--brand-light)", color: "var(--brand)", border: "1px solid var(--brand-light)", borderRadius: 20, padding: "4px 11px", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: "10px 12px", borderTop: "1px solid var(--border)", display: "flex", gap: 8, alignItems: "center" }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything…"
              style={{ flex: 1, border: "1.5px solid var(--border)", borderRadius: 24, padding: "9px 14px", fontSize: 13, outline: "none", fontFamily: "inherit" }}
              autoFocus
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading}
              style={{
                width: 38, height: 38, borderRadius: "50%", border: "none", cursor: "pointer",
                background: input.trim() && !loading ? "var(--brand)" : "var(--border)",
                color: input.trim() && !loading ? "#fff" : "var(--muted)",
                display: "grid", placeItems: "center", transition: "all .15s",
              }}>
              <span className="material-icons-round" style={{ fontSize: 20 }}>send</span>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-5px)} }
      `}</style>
    </>
  );
};
