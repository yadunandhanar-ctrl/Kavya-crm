import { useState, useEffect, useRef } from "react";

const STORAGE_KEY = "exec_crm_v3";

// Milestones are ALWAYS defined here — never persisted to localStorage
const MILESTONES = [
  { id: 1, label: "3 Clients Closed", target: 3, reward: "TWS Earbuds", type: "clientsClosed" },
  { id: 2, label: "7 Clients Closed", target: 7, reward: "Laptop Stand", type: "clientsClosed" },
  { id: 3, label: "10 Clients Closed", target: 10, reward: "Lenovo LOQ Laptop", type: "clientsClosed" },
];

const defaultState = {
  dailyTarget: 50,
  sessions: [],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      // Always inject the canonical milestones — never load from storage
      return { ...defaultState, ...parsed, milestones: MILESTONES };
    }
  } catch {}
  return { ...defaultState, milestones: MILESTONES };
}

function saveState(s) {
  try {
    const { milestones, ...rest } = s;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rest));
  } catch {}
}

const TODAY = new Date().toDateString();

function todaySessions(sessions) {
  return sessions.filter(s => new Date(s.date).toDateString() === TODAY);
}

function sumField(sessions, field) {
  return sessions.reduce((a, s) => a + (Number(s[field]) || 0), 0);
}

function AnimatedNumber({ value, duration = 600 }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);
  useEffect(() => {
    const start = prev.current;
    const end = value;
    if (start === end) return;
    const startTime = performance.now();
    const frame = (now) => {
      const p = Math.min((now - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(start + (end - start) * ease));
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    prev.current = value;
  }, [value, duration]);
  return <>{display}</>;
}

// ── REFINED GLASS SURFACE ─────────────────────────────────────────
const glass = {
  background: "rgba(255,255,255,0.65)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  borderRadius: 24,
  border: "1px solid rgba(255,255,255,0.4)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.06), inset 0 1px rgba(255,255,255,0.6)",
};

const styles = {
  root: {
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', system-ui, sans-serif",
    background: "radial-gradient(circle at top, #ffffff, #f2f2f7 60%, #e9e9ee)",
    minHeight: "100vh",
    color: "#1D1D1F",
    paddingBottom: 110,
  },
  container: {
    maxWidth: 430,
    margin: "0 auto",
    padding: "0 18px",
  },
  card: {
    ...glass,
    padding: "28px 26px",
  },
  label: {
    fontSize: 12,
    fontWeight: 500,
    color: "#6E6E73",
    letterSpacing: "0.06em",
    marginBottom: 4,
    textTransform: "uppercase",
  },
  subtext: {
    fontSize: 14,
    color: "#6E6E73",
    marginTop: 3,
    fontWeight: 400,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 600,
    color: "#1D1D1F",
    marginBottom: 4,
    letterSpacing: "-0.02em",
  },
  blue: { color: "#007AFF" },
  input: {
    width: "100%",
    background: "rgba(118,118,128,0.10)",
    border: "1px solid rgba(118,118,128,0.14)",
    borderRadius: 14,
    padding: "14px 16px",
    fontSize: 16,
    color: "#1D1D1F",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    transition: "border-color 0.2s, background 0.2s",
  },
  btn: {
    width: "100%",
    background: "#007AFF",
    color: "#fff",
    border: "none",
    borderRadius: 16,
    padding: "17px",
    fontSize: 17,
    fontWeight: 600,
    cursor: "pointer",
    letterSpacing: "-0.01em",
    transition: "opacity 0.15s, transform 0.15s",
    fontFamily: "inherit",
  },
  btnSm: {
    background: "rgba(0,122,255,0.08)",
    color: "#007AFF",
    border: "none",
    borderRadius: 10,
    padding: "8px 14px",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.15s",
  },
  btnDanger: {
    background: "rgba(255,59,48,0.08)",
    color: "#FF3B30",
    border: "none",
    borderRadius: 10,
    padding: "8px 14px",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "background 0.15s",
  },
  tab: (active) => ({
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 3,
    padding: "10px 0 8px",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: active ? "#007AFF" : "#8E8E93",
    fontSize: 10,
    fontWeight: active ? 600 : 400,
    fontFamily: "inherit",
    transition: "color 0.2s",
    letterSpacing: "0.02em",
    textTransform: "uppercase",
  }),
};

// ── SVG TAB ICONS ─────────────────────────────────────────────────
const TabIcons = {
  today: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.8"/>
      <path d="M12 7v5l3 3" stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  funnel: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="14" width="4" height="6" rx="1.5" fill={active ? "#007AFF" : "#8E8E93"} opacity={active ? 1 : 0.7}/>
      <rect x="10" y="10" width="4" height="10" rx="1.5" fill={active ? "#007AFF" : "#8E8E93"} opacity={active ? 1 : 0.85}/>
      <rect x="16" y="6" width="4" height="14" rx="1.5" fill={active ? "#007AFF" : "#8E8E93"}/>
    </svg>
  ),
  rewards: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 4l2.09 4.26L19 9.27l-3.5 3.41.83 4.82L12 15.27l-4.33 2.23.83-4.82L5 9.27l4.91-.71L12 4z"
        stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.7" strokeLinejoin="round"
        fill={active ? "rgba(0,122,255,0.12)" : "none"}/>
    </svg>
  ),
  history: (active) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="4" width="14" height="16" rx="3" stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.8"/>
      <path d="M9 9h6M9 13h4" stroke={active ? "#007AFF" : "#8E8E93"} strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  ),
};

const TABS = [
  { id: "today", label: "Today" },
  { id: "funnel", label: "Funnel" },
  { id: "rewards", label: "Rewards" },
  { id: "history", label: "History" },
];

// ─── RING ─────────────────────────────────────────────────────────
function Ring({ progress, size = 172, strokeWidth = 13, color = "#007AFF", children }) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - Math.min(progress, 1));
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke="rgba(0,0,0,0.06)" strokeWidth={strokeWidth}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(0.34,1.56,0.64,1)" }}/>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {children}
      </div>
    </div>
  );
}

// ─── FUNNEL BAR ───────────────────────────────────────────────────
function FunnelBar({ label, value, pct, color }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
        <span style={{ fontSize: 15, fontWeight: 500, color: "#1D1D1F", letterSpacing: "-0.01em" }}>{label}</span>
        <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: "-0.02em" }}>
          {value} <span style={{ fontSize: 13, color: "#6E6E73", fontWeight: 400 }}>{pct}%</span>
        </span>
      </div>
      <div style={{ background: "rgba(0,0,0,0.07)", borderRadius: 100, height: 7, overflow: "hidden" }}>
        <div style={{
          height: "100%", borderRadius: 100, background: color,
          width: `${pct}%`,
          transition: "width 0.9s cubic-bezier(0.34,1.56,0.64,1)",
        }}/>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────
export default function App() {
  const [state, setState] = useState(loadState);
  const [tab, setTab] = useState("today");
  const [form, setForm] = useState({ dms: "", replies: "", interested: "", booked: "", clientsClosed: "", notes: "" });
  const [editingTarget, setEditingTarget] = useState(false);
  const [targetInput, setTargetInput] = useState("");
  const [editingSession, setEditingSession] = useState(null);
  const [toast, setToast] = useState(null);
  const [btnActive, setBtnActive] = useState(false);

  useEffect(() => { saveState(state); }, [state]);

  const todayS = todaySessions(state.sessions);
  const allSessions = state.sessions;

  const todayDMs = sumField(todayS, "dms");
  const todayReplies = sumField(todayS, "replies");
  const todayInterested = sumField(todayS, "interested");
  const todayBooked = sumField(todayS, "booked");
  const totalDMs = sumField(allSessions, "dms");
  const totalBooked = sumField(allSessions, "booked");
  const totalClientsClosed = sumField(allSessions, "clientsClosed");
  const progress = state.dailyTarget > 0 ? todayDMs / state.dailyTarget : 0;

  function pct(num, denom) {
    if (!denom) return 0;
    return Math.round((num / denom) * 100);
  }

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function logSession() {
    if (!form.dms && !form.replies && !form.interested && !form.booked && !form.clientsClosed) return;
    const session = {
      id: Date.now(),
      date: new Date().toISOString(),
      dms: Number(form.dms) || 0,
      replies: Number(form.replies) || 0,
      interested: Number(form.interested) || 0,
      booked: Number(form.booked) || 0,
      clientsClosed: Number(form.clientsClosed) || 0,
      notes: form.notes,
    };
    setState(s => ({ ...s, sessions: [session, ...s.sessions] }));
    setForm({ dms: "", replies: "", interested: "", booked: "", clientsClosed: "", notes: "" });
    window._lastSession = session;
    showToast("logged");
  }

  function deleteSession(id) {
    const session = state.sessions.find(s => s.id === id);
    setState(s => ({ ...s, sessions: s.sessions.filter(x => x.id !== id) }));
    window._undoSession = session;
    showToast("deleted");
  }

  function updateSession(id, field, val) {
    setState(s => ({
      ...s,
      sessions: s.sessions.map(x => x.id === id ? { ...x, [field]: isNaN(val) ? val : Number(val) } : x)
    }));
  }

  const milestoneProgress = (m) => {
    if (m.type === "clientsClosed") return totalClientsClosed;
    if (m.type === "booked") return totalBooked;
    return totalDMs;
  };

  // ── TODAY TAB ──────────────────────────────────────────────────
  const TodayView = () => (
    <>
      <div style={{ ...styles.card, marginBottom: 20, textAlign: "center", paddingTop: 36, paddingBottom: 36 }}>
        <p style={{ ...styles.label, marginBottom: 24 }}>Today's Focus</p>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <Ring progress={progress} color={progress >= 1 ? "#34C759" : "#007AFF"}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: "#1D1D1F" }}>
                <AnimatedNumber value={todayDMs}/>
              </div>
              <div style={{ fontSize: 13, color: "#6E6E73", marginTop: 4, fontWeight: 400 }}>
                of {state.dailyTarget} DMs
              </div>
            </div>
          </Ring>
        </div>
        <div style={{ fontSize: 17, fontWeight: 500, color: progress >= 1 ? "#34C759" : "#1D1D1F", letterSpacing: "-0.01em", marginBottom: 20 }}>
          {progress >= 1 ? "🎉 Goal crushed today" : `${state.dailyTarget - todayDMs} remaining`}
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          {editingTarget ? (
            <>
              <input style={{ ...styles.input, width: 130, textAlign: "center", fontSize: 15 }}
                value={targetInput}
                onChange={e => setTargetInput(e.target.value)}
                placeholder="Daily target"
                type="number"
                autoFocus/>
              <button style={{ ...styles.btnSm, padding: "10px 18px", fontSize: 15 }} onClick={() => {
                if (Number(targetInput) > 0) setState(s => ({ ...s, dailyTarget: Number(targetInput) }));
                setEditingTarget(false);
              }}>Save</button>
            </>
          ) : (
            <button style={{ ...styles.btnSm, padding: "10px 20px", fontSize: 14 }}
              onClick={() => { setEditingTarget(true); setTargetInput(state.dailyTarget); }}>
              Edit target
            </button>
          )}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        {[
          { label: "Replies", value: todayReplies, sub: `${pct(todayReplies, todayDMs)}% rate` },
          { label: "Interested", value: todayInterested, sub: `${pct(todayInterested, todayReplies)}% of replies` },
          { label: "Booked Today", value: todayBooked, accent: "#34C759", sub: "meetings" },
          { label: "Total Booked", value: totalBooked, accent: "#007AFF", sub: "all time" },
        ].map(m => (
          <div key={m.label} className="glass-hover" style={{ ...glass, borderRadius: 22, padding: "22px 20px" }}>
            <p style={styles.label}>{m.label}</p>
            <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-0.03em", color: m.accent || "#1D1D1F", lineHeight: 1.1, marginTop: 6 }}>
              <AnimatedNumber value={m.value}/>
            </div>
            <p style={{ ...styles.subtext, marginTop: 4 }}>{m.sub}</p>
          </div>
        ))}
      </div>

      <div style={{ ...styles.card, marginBottom: 20 }}>
        <p style={{ ...styles.sectionTitle, marginBottom: 2 }}>Log Session</p>
        <p style={{ ...styles.subtext, marginBottom: 22 }}>Record your outreach activity</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
          {[["dms", "DMs Sent"], ["replies", "Replies"], ["interested", "Interested"], ["booked", "Booked"]].map(([k, label]) => (
            <div key={k}>
              <p style={{ ...styles.label, marginBottom: 7 }}>{label}</p>
              <input type="number" style={styles.input} placeholder="0"
                value={form[k]}
                onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))}/>
            </div>
          ))}
        </div>
        {/* Clients Closed — full width, highlighted */}
        <div style={{ marginBottom: 14 }}>
          <p style={{ ...styles.label, marginBottom: 7, color: "#34C759" }}>Clients Closed 🏆</p>
          <input type="number" style={{ ...styles.input, border: "1px solid rgba(52,199,89,0.3)", background: "rgba(52,199,89,0.06)" }}
            placeholder="0"
            value={form.clientsClosed}
            onChange={e => setForm(f => ({ ...f, clientsClosed: e.target.value }))}/>
        </div>
        <div style={{ marginBottom: 20 }}>
          <p style={{ ...styles.label, marginBottom: 7 }}>Notes</p>
          <input type="text" style={styles.input} placeholder="What worked today?"
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}/>
        </div>
        <button
          style={{ ...styles.btn, opacity: btnActive ? 0.82 : 1, transform: btnActive ? "scale(0.98)" : "scale(1)" }}
          onMouseDown={() => setBtnActive(true)}
          onMouseUp={() => setBtnActive(false)}
          onMouseLeave={() => setBtnActive(false)}
          onClick={logSession}>
          Log Session
        </button>
      </div>
    </>
  );

  // ── FUNNEL TAB ─────────────────────────────────────────────────
  const FunnelView = () => {
    const dmTotal = totalDMs;
    const repTotal = sumField(allSessions, "replies");
    const intTotal = sumField(allSessions, "interested");
    const bkTotal = totalBooked;
    return (
      <>
        <div style={{ ...styles.card, marginBottom: 16 }}>
          <p style={{ ...styles.sectionTitle, marginBottom: 2 }}>Conversion Funnel</p>
          <p style={{ ...styles.subtext, marginBottom: 28 }}>All-time performance</p>
          <FunnelBar label="DMs Sent" value={dmTotal} pct={dmTotal > 0 ? 100 : 0} color="#007AFF"/>
          <FunnelBar label="Replies" value={repTotal} pct={pct(repTotal, dmTotal)} color="#5856D6"/>
          <FunnelBar label="Interested" value={intTotal} pct={pct(intTotal, dmTotal)} color="#FF9500"/>
          <FunnelBar label="Booked" value={bkTotal} pct={pct(bkTotal, dmTotal)} color="#34C759"/>
        </div>
        <div style={{ ...glass, borderRadius: 22, padding: "24px 26px" }}>
          <p style={{ ...styles.label, marginBottom: 20 }}>Key Ratios</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            {[
              ["DM → Reply", `${pct(repTotal, dmTotal)}%`],
              ["Reply → Interest", `${pct(intTotal, repTotal)}%`],
              ["Interest → Booked", `${pct(bkTotal, intTotal)}%`],
              ["DM → Booked", `${pct(bkTotal, dmTotal)}%`],
            ].map(([k, v]) => (
              <div key={k}>
                <p style={{ fontSize: 12, color: "#6E6E73", marginBottom: 4, letterSpacing: "0.02em" }}>{k}</p>
                <p style={{ fontSize: 26, fontWeight: 700, color: "#007AFF", letterSpacing: "-0.03em", margin: 0 }}>{v}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  };

  // ── REWARDS TAB ─────────────────────────────────────────────────
  const rewardIcons = ["🎧", "🖥️", "💻"];
  const RewardsView = () => (
    <>
      <div style={{ ...styles.card, marginBottom: 16 }}>
        <p style={{ ...styles.sectionTitle, marginBottom: 2 }}>Milestones</p>
        <p style={styles.subtext}>Clients Closed: {totalClientsClosed} of 10</p>
      </div>
      {state.milestones.map((m, idx) => {
        const current = milestoneProgress(m);
        const p = Math.min(current / m.target, 1);
        const done = p >= 1;
        return (
          <div key={m.id} className="glass-hover" style={{ ...glass, borderRadius: 22, padding: "24px 26px", marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                  <span style={{ fontSize: 24 }}>{rewardIcons[idx] || "🎁"}</span>
                  <p style={{ fontSize: 16, fontWeight: 600, margin: 0, letterSpacing: "-0.01em", color: done ? "#34C759" : "#1D1D1F" }}>
                    {m.reward}
                  </p>
                </div>
                <p style={{ fontSize: 13, color: "#6E6E73", margin: "0 0 0 34px" }}>{m.label}</p>
              </div>
              <div style={{ textAlign: "right", marginLeft: 12 }}>
                <p style={{ fontSize: 22, fontWeight: 700, color: done ? "#34C759" : "#007AFF", letterSpacing: "-0.03em", margin: 0 }}>
                  {Math.min(current, m.target)}<span style={{ fontSize: 15, fontWeight: 400, color: "#6E6E73" }}>/{m.target}</span>
                </p>
                {done && <p style={{ fontSize: 12, color: "#34C759", fontWeight: 500, margin: "2px 0 0" }}>Unlocked ✓</p>}
              </div>
            </div>
            <div style={{ background: "rgba(0,0,0,0.06)", borderRadius: 100, height: 6, overflow: "hidden" }}>
              <div style={{
                height: "100%", borderRadius: 100,
                background: done ? "#34C759" : "#007AFF",
                width: `${p * 100}%`,
                transition: "width 0.9s cubic-bezier(0.34,1.56,0.64,1)",
              }}/>
            </div>
          </div>
        );
      })}
    </>
  );

  // ── HISTORY TAB ─────────────────────────────────────────────────
  const HistoryView = () => (
    <>
      <div style={{ ...styles.card, marginBottom: 16 }}>
        <p style={{ ...styles.sectionTitle, marginBottom: 2 }}>Session History</p>
        <p style={styles.subtext}>{state.sessions.length} session{state.sessions.length !== 1 ? "s" : ""} logged</p>
      </div>
      {state.sessions.length === 0 && (
        <div style={{ textAlign: "center", padding: "72px 0", color: "#6E6E73" }}>
          <div style={{ fontSize: 44, marginBottom: 14 }}>📭</div>
          <p style={{ fontSize: 16, fontWeight: 400, margin: 0 }}>No sessions yet</p>
          <p style={{ fontSize: 14, marginTop: 6, color: "#8E8E93" }}>Start logging from Today tab</p>
        </div>
      )}
      {state.sessions.map(s => {
        const isEditing = editingSession === s.id;
        const d = new Date(s.date);
        const dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
        return (
          <div key={s.id} style={{ ...glass, borderRadius: 22, padding: "22px 24px", marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <p style={{ fontSize: 13, color: "#6E6E73", fontWeight: 500, margin: 0 }}>{dateStr}</p>
              <div style={{ display: "flex", gap: 8 }}>
                <button style={styles.btnSm} onClick={() => setEditingSession(isEditing ? null : s.id)}>
                  {isEditing ? "Done" : "Edit"}
                </button>
                <button style={styles.btnDanger} onClick={() => deleteSession(s.id)}>Delete</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 10, marginBottom: s.notes || isEditing ? 14 : 0 }}>
              {[["DMs", "dms"], ["Replies", "replies"], ["Int.", "interested"], ["Booked", "booked"], ["Closed", "clientsClosed"]].map(([label, field]) => (
                <div key={field}>
                  <p style={{ fontSize: 11, color: field === "clientsClosed" ? "#34C759" : "#6E6E73", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em", fontWeight: 500 }}>{label}</p>
                  {isEditing ? (
                    <input type="number" style={{ ...styles.input, padding: "9px 8px", fontSize: 14, ...(field === "clientsClosed" ? { border: "1px solid rgba(52,199,89,0.3)", background: "rgba(52,199,89,0.06)" } : {}) }}
                      value={s[field] ?? 0}
                      onChange={e => updateSession(s.id, field, e.target.value)}/>
                  ) : (
                    <p style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.03em", margin: 0, color: field === "clientsClosed" && s[field] > 0 ? "#34C759" : "#1D1D1F" }}>{s[field] ?? 0}</p>
                  )}
                </div>
              ))}
            </div>
            {s.notes && !isEditing && <p style={{ fontSize: 14, color: "#6E6E73", margin: 0, fontStyle: "italic" }}>"{s.notes}"</p>}
            {isEditing && (
              <div style={{ marginTop: 4 }}>
                <p style={{ ...styles.label, marginBottom: 7 }}>Notes</p>
                <input type="text" style={styles.input}
                  value={s.notes}
                  onChange={e => updateSession(s.id, "notes", e.target.value)}/>
              </div>
            )}
          </div>
        );
      })}
    </>
  );

  const views = { today: TodayView, funnel: FunnelView, rewards: RewardsView, history: HistoryView };
  const ActiveView = views[tab];
  const pageTitle = { today: "Daily Focus", funnel: "Conversion", rewards: "Rewards", history: "History" };

  return (
    <div style={styles.root}>
      {/* HEADER */}
      <div style={{ paddingTop: 60, paddingBottom: 0, textAlign: "center" }}>
        <p style={{ fontSize: 13, color: "#6E6E73", letterSpacing: "0.02em", fontWeight: 400, margin: "0 0 5px" }}>
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
        <h1 style={{ fontSize: 30, fontWeight: 600, letterSpacing: "-0.02em", margin: "0 0 24px", color: "#1D1D1F" }}>
          {pageTitle[tab]}
        </h1>
      </div>

      {/* CONTENT */}
      <div style={styles.container}>
        <ActiveView/>
      </div>

      {/* BOTTOM TAB BAR */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "rgba(255,255,255,0.82)",
        backdropFilter: "blur(30px)",
        WebkitBackdropFilter: "blur(30px)",
        borderTop: "1px solid rgba(0,0,0,0.06)",
        paddingBottom: "env(safe-area-inset-bottom, 10px)",
        zIndex: 100,
      }}>
        <div style={{ display: "flex", maxWidth: 430, margin: "0 auto" }}>
          {TABS.map(t => {
            const active = tab === t.id;
            return (
              <button key={t.id} style={styles.tab(active)} onClick={() => setTab(t.id)}>
                <div style={{
                  padding: "5px 18px 4px",
                  borderRadius: 12,
                  background: active ? "rgba(0,122,255,0.10)" : "transparent",
                  transition: "background 0.2s",
                  marginBottom: 1,
                }}>
                  {TabIcons[t.id](active)}
                </div>
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TOAST */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)",
          background: "rgba(28,28,30,0.88)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          color: "#fff",
          padding: "13px 26px",
          borderRadius: 100,
          fontSize: 14,
          fontWeight: 500,
          fontFamily: "inherit",
          animation: "fadeInUp 0.22s ease",
          zIndex: 200,
          whiteSpace: "nowrap",
          letterSpacing: "-0.01em",
          display: "flex",
          alignItems: "center",
          gap: 4,
        }}>
          {toast.includes("logged") ? "✓ Session logged" : "Session deleted"}
          <button style={{
            background: "none", border: "none", color: "#007AFF",
            fontWeight: 600, cursor: "pointer", marginLeft: 6,
            fontFamily: "inherit", fontSize: 14, padding: 0,
          }} onClick={() => {
            if (toast.includes("logged") && window._lastSession) {
              // Undo log — remove the last added session
              setState(s => ({ ...s, sessions: s.sessions.filter(x => x.id !== window._lastSession.id) }));
              window._lastSession = null;
            } else if (toast.includes("deleted") && window._undoSession) {
              setState(s => ({ ...s, sessions: [window._undoSession, ...s.sessions] }));
              window._undoSession = null;
            }
            setToast(null);
          }}>Undo</button>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(10px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        * { -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
        input[type=number]::-webkit-inner-spin-button,
        input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
        input[type=number] { -moz-appearance: textfield; }
        body { margin: 0; }
        .glass-hover { transition: transform 0.22s ease, box-shadow 0.22s ease; }
        .glass-hover:hover {
          transform: scale(1.012);
          box-shadow: 0 16px 40px rgba(0,0,0,0.09), inset 0 1px rgba(255,255,255,0.75);
        }
        input:focus {
          border-color: rgba(0,122,255,0.38) !important;
          background: rgba(0,122,255,0.04) !important;
        }
      `}</style>
    </div>
  );
}