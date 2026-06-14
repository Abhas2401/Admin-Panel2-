import { useState, useEffect, useRef } from "react";

// ── Colour tokens ────────────────────────────────────────────────────────────
const C = {
  red900: "#7F1D1D",
  red800: "#991B1B",
  red700: "#B91C1C",
  red600: "#DC2626",
  red500: "#EF4444",
  red400: "#F87171",
  red100: "#FEE2E2",
  red50:  "#FFF5F5",
  white:  "#FFFFFF",
  gray50: "#F9FAFB",
  gray100:"#F3F4F6",
  gray200:"#E5E7EB",
  gray300:"#D1D5DB",
  gray400:"#9CA3AF",
  gray500:"#6B7280",
  gray700:"#374151",
  gray900:"#111827",
  green:  "#15803D",
  greenBg:"#DCFCE7",
  amber:  "#92400E",
  amberBg:"#FEF3C7",
};

// ── Shared styles ────────────────────────────────────────────────────────────
const s = {
  sidebar: {
    width: 220, minWidth: 220,
    background: C.red900,
    display: "flex", flexDirection: "column",
    height: "100vh", overflow: "hidden",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  sidebarLogo: {
    padding: "20px 18px 16px",
    borderBottom: `1px solid rgba(255,255,255,0.12)`,
    display: "flex", alignItems: "center", gap: 10,
  },
  logoMark: {
    width: 32, height: 32, borderRadius: 8,
    background: C.red600,
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 16, color: C.white,
  },
  logoName: { fontSize: 15, fontWeight: 600, color: C.white },
  logoSub: { fontSize: 10, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.08em" },
  navSection: { padding: "12px 10px 4px" },
  navLabel: { fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.08em", padding: "0 8px 6px" },
  navItemBase: {
    display: "flex", alignItems: "center", gap: 9,
    padding: "8px 10px", borderRadius: 8,
    fontSize: 13, fontWeight: 400, cursor: "pointer",
    border: "none", background: "none", width: "100%", textAlign: "left",
    transition: "background 0.12s, color 0.12s", color: "rgba(255,255,255,0.65)",
  },
  navItemActive: { background: "rgba(255,255,255,0.15)", color: C.white, fontWeight: 500 },
  badge: {
    marginLeft: "auto", background: C.red600, color: C.white,
    fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 10,
  },
  sidebarFooter: {
    marginTop: "auto", padding: "12px 10px",
    borderTop: "1px solid rgba(255,255,255,0.12)",
  },
  topbar: {
    background: C.white, borderBottom: `1px solid ${C.gray200}`,
    padding: "0 24px", height: 54,
    display: "flex", alignItems: "center", gap: 12,
    position: "sticky", top: 0, zIndex: 10, flexShrink: 0,
  },
  topbarTitle: { fontSize: 15, fontWeight: 600, color: C.gray900, flex: 1 },
  searchBox: {
    display: "flex", alignItems: "center", gap: 8,
    background: C.gray50, border: `1px solid ${C.gray200}`,
    borderRadius: 8, padding: "6px 12px",
    color: C.gray400, fontSize: 13, width: 200,
  },
  iconBtn: {
    width: 34, height: 34, borderRadius: 8,
    border: `1px solid ${C.gray200}`, background: C.white,
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: C.gray500, position: "relative",
    flexShrink: 0,
  },
  avatar: {
    width: 32, height: 32, borderRadius: "50%",
    background: C.red100, display: "flex",
    alignItems: "center", justifyContent: "center",
    fontSize: 12, fontWeight: 600, color: C.red700, cursor: "pointer",
    flexShrink: 0,
  },
  content: { padding: 24, flex: 1, background: C.gray50 },
  sectionHeader: { marginBottom: 20, display: "flex", alignItems: "flex-start", justifyContent: "space-between" },
  sectionTitle: { fontSize: 18, fontWeight: 600, color: C.gray900 },
  sectionSub: { fontSize: 13, color: C.gray500, marginTop: 2 },
  btn: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "7px 14px", borderRadius: 8,
    fontSize: 13, fontWeight: 500, cursor: "pointer",
    border: `1px solid ${C.gray200}`, background: C.white, color: C.gray700,
  },
  btnPrimary: {
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "7px 14px", borderRadius: 8,
    fontSize: 13, fontWeight: 500, cursor: "pointer",
    border: `1px solid ${C.red700}`, background: C.red700, color: C.white,
  },
  metricsGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 24 },
  metricCard: { background: C.white, border: `1px solid ${C.gray200}`, borderRadius: 10, padding: 16 },
  metricLabel: { fontSize: 12, color: C.gray500, marginBottom: 6, display: "flex", alignItems: "center", gap: 6 },
  metricValue: { fontSize: 24, fontWeight: 600, color: C.gray900, lineHeight: 1 },
  metricUp: { fontSize: 11, color: C.green, marginTop: 4 },
  metricDown: { fontSize: 11, color: C.red600, marginTop: 4 },
  card: {
    background: C.white, border: `1px solid ${C.gray200}`,
    borderRadius: 12, padding: "16px 18px",
  },
  cardTitle: { fontSize: 14, fontWeight: 600, color: C.gray900, marginBottom: 14, display: "flex", alignItems: "center", justifyContent: "space-between" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { fontSize: 11, color: C.gray400, textTransform: "uppercase", letterSpacing: "0.05em", padding: "0 12px 8px", textAlign: "left", fontWeight: 500 },
  td: { padding: "10px 12px", fontSize: 13, color: C.gray900, borderTop: `1px solid ${C.gray100}` },
  pillActive: { background: C.greenBg, color: C.green, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillTrial: { background: C.red100, color: C.red800, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillInactive: { background: C.gray100, color: C.gray500, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillPending: { background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillFailed: { background: C.red100, color: C.red800, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillPro: { background: C.red100, color: C.red700, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillStarter: { background: C.greenBg, color: C.green, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  pillTeam: { background: C.amberBg, color: C.amber, fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 10 },
  usageBarTrack: { height: 6, borderRadius: 3, background: C.gray100, marginTop: 4 },
  toggle: (on) => ({
    width: 36, height: 20, borderRadius: 10,
    background: on ? C.red600 : C.gray200, position: "relative",
    cursor: "pointer", transition: "background 0.15s", flexShrink: 0,
  }),
  toggleThumb: (on) => ({
    position: "absolute", width: 14, height: 14, background: C.white,
    borderRadius: "50%", top: 3, left: on ? 19 : 3, transition: "left 0.15s",
  }),
  tabRow: { display: "flex", gap: 2, marginBottom: 20, borderBottom: `1px solid ${C.gray200}` },
  tab: (active) => ({
    padding: "9px 16px", fontSize: 13, cursor: "pointer",
    color: active ? C.red700 : C.gray500,
    borderBottom: active ? `2px solid ${C.red700}` : "2px solid transparent",
    fontWeight: active ? 600 : 400, marginBottom: -1,
  }),
  input: {
    width: "100%", padding: "8px 12px", borderRadius: 8,
    border: `1px solid ${C.gray200}`,
    background: C.white, color: C.gray900, fontSize: 13, outline: "none",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  select: {
    padding: "7px 10px", borderRadius: 8,
    border: `1px solid ${C.gray200}`,
    background: C.white, color: C.gray900, fontSize: 13, cursor: "pointer", outline: "none",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  alert: {
    padding: "10px 14px", borderRadius: 8, fontSize: 13,
    marginBottom: 12, display: "flex", alignItems: "center", gap: 8,
    background: C.red50, color: C.red800, border: `1px solid ${C.red100}`,
  },
  modelRow: (sel) => ({
    display: "flex", alignItems: "center", gap: 10, padding: 12,
    border: `${sel ? "1.5px" : "1px"} solid ${sel ? C.red600 : C.gray200}`,
    borderRadius: 8, marginBottom: 8, cursor: "pointer",
    background: sel ? C.red50 : C.white,
  }),
  radio: (sel) => ({
    width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
    border: `2px solid ${sel ? C.red600 : C.gray300}`,
    background: sel ? C.red600 : C.white,
    boxShadow: sel ? `inset 0 0 0 3px ${C.white}` : "none",
  }),
  planCard: (featured) => ({
    border: `${featured ? "2px" : "1px"} solid ${featured ? C.red600 : C.gray200}`,
    borderRadius: 12, padding: 18, background: C.white,
  }),
};

// ── Data ─────────────────────────────────────────────────────────────────────
const USERS = [
  { name:"Priya Sharma",   email:"priya@lexfirm.io",       plan:"Starter", status:"trial",    docs:12,   joined:"Jun 14, 2026" },
  { name:"Marco Rossi",    email:"marco@legaldraft.co",     plan:"Pro",     status:"active",   docs:340,  joined:"Apr 2, 2026"  },
  { name:"Kevin Chen",     email:"k.chen@corp.com",         plan:"Pro",     status:"inactive", docs:89,   joined:"Feb 18, 2026" },
  { name:"Aisha Okafor",   email:"aisha@lex.ng",            plan:"Team",    status:"active",   docs:1240, joined:"Jan 5, 2026"  },
  { name:"Sophie Martin",  email:"s.martin@cabinet.fr",     plan:"Starter", status:"active",   docs:56,   joined:"May 11, 2026" },
  { name:"Raj Patel",      email:"raj@startuplegal.in",     plan:"Starter", status:"active",   docs:23,   joined:"Jun 1, 2026"  },
  { name:"Emily Zhang",    email:"e.zhang@nexuslegal.com",  plan:"Pro",     status:"active",   docs:512,  joined:"Mar 7, 2026"  },
  { name:"Tom Müller",     email:"t.muller@recht.de",       plan:"Team",    status:"active",   docs:890,  joined:"Nov 12, 2025" },
];

const DOCS = [
  { name:"NDA – Axiom × TechCorp",   type:"NDA",        user:"aisha@lex.ng",           tokens:"4,120", created:"Jun 14" },
  { name:"Employment – Senior Dev",   type:"Employment", user:"marco@legaldraft.co",    tokens:"3,290", created:"Jun 13" },
  { name:"SaaS Master Agreement",     type:"Service",    user:"e.zhang@nexuslegal.com", tokens:"5,880", created:"Jun 13" },
  { name:"Privacy Policy v3",         type:"Privacy",    user:"t.muller@recht.de",      tokens:"2,100", created:"Jun 12" },
  { name:"Consulting Agreement",      type:"Service",    user:"raj@startuplegal.in",    tokens:"1,920", created:"Jun 11" },
  { name:"Non-compete Clause",        type:"NDA",        user:"s.martin@cabinet.fr",    tokens:"890",   created:"Jun 11" },
  { name:"Board Resolution",          type:"Corporate",  user:"k.chen@corp.com",        tokens:"1,440", created:"Jun 10" },
];

const BILLING = [
  { user:"aisha@lex.ng",           plan:"Team",    amount:"$199", date:"Jun 1", status:"active"  },
  { user:"marco@legaldraft.co",    plan:"Pro",     amount:"$79",  date:"Jun 1", status:"active"  },
  { user:"k.chen@corp.com",        plan:"Pro",     amount:"$79",  date:"Jun 1", status:"pending" },
  { user:"t.muller@recht.de",      plan:"Team",    amount:"$199", date:"Jun 1", status:"active"  },
  { user:"e.zhang@nexuslegal.com", plan:"Pro",     amount:"$79",  date:"Jun 1", status:"active"  },
  { user:"raj@startuplegal.in",    plan:"Starter", amount:"$29",  date:"Jun 1", status:"failed"  },
  { user:"s.martin@cabinet.fr",    plan:"Starter", amount:"$29",  date:"Jun 1", status:"active"  },
];

const ACTIVITY = [
  { icon:"👤", color: C.red100,   textColor: C.red700,   text:"New signup · priya@lexfirm.io",         time:"2 min ago · Starter plan"       },
  { icon:"↑",  color: C.greenBg,  textColor: C.green,    text:"Upgrade · marco@legaldraft.co",          time:"14 min ago · Starter → Pro"     },
  { icon:"!",  color: C.amberBg,  textColor: C.amber,    text:"Payment failed · k.chen@corp.com",       time:"41 min ago · Retry pending"     },
  { icon:"✓",  color: C.red100,   textColor: C.red700,   text:"500 docs milestone · axiom legal",       time:"1 hr ago · Team plan"           },
  { icon:"×",  color: C.gray100,  textColor: C.gray500,  text:"Churn · s.patel@drafts.in",              time:"3 hr ago · Was Starter"         },
];

const AVATAR_COLORS = [C.red700, C.green, C.red500, "#185FA5", C.amber, "#993556", "#639922", C.red800];
function initials(name) { return name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase(); }
function planPill(plan) {
  if (plan === "Pro")     return <span style={s.pillPro}>{plan}</span>;
  if (plan === "Starter") return <span style={s.pillStarter}>{plan}</span>;
  return <span style={s.pillTeam}>{plan}</span>;
}
function statusPill(st) {
  if (st === "active")   return <span style={s.pillActive}>{st}</span>;
  if (st === "trial")    return <span style={s.pillTrial}>{st}</span>;
  if (st === "pending")  return <span style={s.pillPending}>{st}</span>;
  if (st === "failed")   return <span style={s.pillFailed}>{st}</span>;
  return <span style={s.pillInactive}>{st}</span>;
}

// ── Mini Toggle ──────────────────────────────────────────────────────────────
function Toggle({ initial = true }) {
  const [on, setOn] = useState(initial);
  return (
    <div style={s.toggle(on)} onClick={() => setOn(v => !v)}>
      <div style={s.toggleThumb(on)} />
    </div>
  );
}

// ── Charts via Canvas ────────────────────────────────────────────────────────
function LineChart({ data, color = C.red600, height = 200 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const pad = { t:10, r:10, b:30, l:40 };
    const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;
    const min = Math.min(...data), max = Math.max(...data);
    const xScale = i => pad.l + (i / (data.length - 1)) * iW;
    const yScale = v => pad.t + iH - ((v - min) / (max - min)) * iH;
    ctx.clearRect(0, 0, W, H);
    // fill
    ctx.beginPath();
    ctx.moveTo(xScale(0), yScale(data[0]));
    data.forEach((v, i) => ctx.lineTo(xScale(i), yScale(v)));
    ctx.lineTo(xScale(data.length-1), H - pad.b);
    ctx.lineTo(xScale(0), H - pad.b);
    ctx.closePath();
    ctx.fillStyle = color + "18";
    ctx.fill();
    // line
    ctx.beginPath();
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    data.forEach((v, i) => i === 0 ? ctx.moveTo(xScale(i), yScale(v)) : ctx.lineTo(xScale(i), yScale(v)));
    ctx.stroke();
    // y labels
    ctx.fillStyle = C.gray400; ctx.font = "10px system-ui"; ctx.textAlign = "right";
    [0, 0.5, 1].forEach(p => {
      const v = Math.round(min + p * (max - min));
      const y = yScale(v);
      ctx.fillText(v, pad.l - 4, y + 3);
    });
  }, [data, color]);
  return <canvas ref={ref} width={560} height={height} style={{width:"100%", height}} />;
}

function BarChart({ labels, datasets, height = 220 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const pad = { t:10, r:10, b:30, l:46 };
    const iW = W - pad.l - pad.r, iH = H - pad.t - pad.b;
    const n = labels.length, ds = datasets.length;
    const allVals = datasets.flatMap(d => d.data);
    const max = Math.max(...allVals);
    const gapRatio = 0.3;
    const groupW = iW / n;
    const barW = (groupW * (1 - gapRatio)) / ds;
    ctx.clearRect(0, 0, W, H);
    // grid
    ctx.strokeStyle = C.gray100; ctx.lineWidth = 1;
    [0.25, 0.5, 0.75, 1].forEach(p => {
      const y = pad.t + iH - p * iH;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    });
    // bars
    datasets.forEach((ds2, di) => {
      ctx.fillStyle = ds2.color;
      ds2.data.forEach((v, gi) => {
        const bH = (v / max) * iH;
        const x = pad.l + gi * groupW + (groupW * gapRatio / 2) + di * barW;
        const y = pad.t + iH - bH;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(x, y, barW - 2, bH, [3,3,0,0]) : ctx.rect(x, y, barW - 2, bH);
        ctx.fill();
      });
    });
    // x labels
    ctx.fillStyle = C.gray400; ctx.font = "10px system-ui"; ctx.textAlign = "center";
    labels.forEach((l, i) => ctx.fillText(l, pad.l + i * groupW + groupW/2, H - 8));
    // y labels
    ctx.textAlign = "right";
    [0, 0.5, 1].forEach(p => {
      const v = Math.round(p * max);
      ctx.fillText(v >= 1000 ? (v/1000).toFixed(1)+"k" : v, pad.l - 4, pad.t + iH - p*iH + 3);
    });
  }, [labels, datasets, height]);
  return <canvas ref={ref} width={560} height={height} style={{width:"100%", height}} />;
}

function DonutChart({ data, colors: clrs, size = 110 }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = size/2, cy = size/2, r = size*0.42, ri = size*0.27;
    ctx.clearRect(0, 0, size, size);
    const total = data.reduce((a,b)=>a+b,0);
    let angle = -Math.PI/2;
    data.forEach((v, i) => {
      const sweep = (v / total) * 2 * Math.PI;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, angle, angle + sweep);
      ctx.closePath();
      ctx.fillStyle = clrs[i];
      ctx.fill();
      angle += sweep;
    });
    ctx.beginPath();
    ctx.arc(cx, cy, ri, 0, 2*Math.PI);
    ctx.fillStyle = C.white;
    ctx.fill();
  }, [data, clrs, size]);
  return <canvas ref={ref} width={size} height={size} style={{width:size, height:size}} />;
}

// ── Nav item ─────────────────────────────────────────────────────────────────
function NavItem({ label, icon, active, badge, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      style={{...s.navItemBase, ...(active || hover ? s.navItemActive : {})}}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <span style={{fontSize:16,width:18}}>{icon}</span>
      {label}
      {badge && <span style={s.badge}>{badge}</span>}
    </button>
  );
}

// ── Page: Dashboard ───────────────────────────────────────────────────────────
function Dashboard({ onNav }) {
  const docData = [320,410,380,560,490,620,700,640,580,720,810,760,890,940];
  return (
    <div>
      <div style={s.sectionHeader}>
        <div>
          <div style={s.sectionTitle}>Overview</div>
          <div style={s.sectionSub}>Last 30 days · Updated just now</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button style={s.btn}>📅 Jun 2026</button>
          <button style={s.btnPrimary}>↓ Export</button>
        </div>
      </div>

      <div style={s.metricsGrid}>
        {[
          { label:"Total users", icon:"👥", value:"2,418",   change:"+12.4% vs last month", up:true  },
          { label:"Docs drafted", icon:"📄", value:"14,830",  change:"+8.1% vs last month",  up:true  },
          { label:"MRR",          icon:"💳", value:"$38,240", change:"+6.7% vs last month",  up:true  },
          { label:"AI tokens",    icon:"🧠", value:"198M",    change:"-2.1% vs last month",  up:false },
        ].map(m => (
          <div key={m.label} style={s.metricCard}>
            <div style={s.metricLabel}><span>{m.icon}</span>{m.label}</div>
            <div style={s.metricValue}>{m.value}</div>
            <div style={m.up ? s.metricUp : s.metricDown}>{m.up ? "↑" : "↓"} {m.change}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>
        <div style={s.card}>
          <div style={s.cardTitle}>
            Document drafts over time
            <span style={{fontSize:12,fontWeight:400,color:C.red600,cursor:"pointer"}} onClick={() => onNav("analytics")}>View full →</span>
          </div>
          <LineChart data={docData} color={C.red600} height={200} />
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Recent activity</div>
          {ACTIVITY.map((a,i) => (
            <div key={i} style={{display:"flex",alignItems:"flex-start",gap:10,padding:"8px 0",borderTop:i>0?`1px solid ${C.gray100}`:"none"}}>
              <div style={{width:28,height:28,borderRadius:"50%",background:a.color,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,color:a.textColor,flexShrink:0,marginTop:1,fontWeight:600}}>
                {a.icon}
              </div>
              <div>
                <div style={{fontSize:13,color:C.gray900}}>{a.text}</div>
                <div style={{fontSize:11,color:C.gray400,marginTop:1}}>{a.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={s.card}>
          <div style={s.cardTitle}>Plan distribution</div>
          <div style={{display:"flex",gap:16,alignItems:"center"}}>
            <DonutChart data={[1402,750,266]} colors={[C.red600, C.red300, C.red100]} size={110} />
            <div style={{flex:1}}>
              {[["Starter",1402,"58%",C.red600],["Pro",750,"31%",C.red300],["Team",266,"11%",C.red100]].map(([name,count,pct,clr]) => (
                <div key={name} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
                  <span style={{display:"flex",alignItems:"center",gap:6,fontSize:13}}>
                    <span style={{width:10,height:10,borderRadius:2,background:clr,display:"inline-block"}}></span>{name}
                  </span>
                  <span style={{fontSize:13,fontWeight:500,color:C.gray900}}>{count.toLocaleString()} <span style={{color:C.gray400,fontWeight:400}}>{pct}</span></span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Top document types</div>
          {[["NDA",4120,5000,C.red600],["Employment contract",3290,5000,C.red400],["Service agreement",2880,5000,C.red300],["Privacy policy",2100,5000,C.red100]].map(([name,val,max,clr]) => (
            <div key={name} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:3}}>
                <span style={{color:C.gray500}}>{name}</span>
                <span style={{fontWeight:500,color:C.gray900}}>{val.toLocaleString()}</span>
              </div>
              <div style={s.usageBarTrack}>
                <div style={{height:"100%",borderRadius:3,background:clr,width:`${Math.round(val/max*100)}%`}} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Page: Analytics ───────────────────────────────────────────────────────────
function Analytics() {
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Analytics</div><div style={s.sectionSub}>Usage trends and document insights</div></div>
        <button style={s.btnPrimary}>↓ Export CSV</button>
      </div>
      <div style={s.metricsGrid}>
        {[
          { label:"Avg. session",   value:"11.4m", change:"+1.2m",  up:true  },
          { label:"Return rate",    value:"68%",   change:"+3.4%",  up:true  },
          { label:"Avg. draft time",value:"3.2m",  change:"+0.4m",  up:false },
          { label:"Satisfaction",   value:"4.7",   change:"+0.2",   up:true  },
        ].map(m => (
          <div key={m.label} style={s.metricCard}>
            <div style={s.metricLabel}>{m.label}</div>
            <div style={s.metricValue}>{m.value}</div>
            <div style={m.up ? s.metricUp : s.metricDown}>{m.up?"↑":"↓"} {m.change} vs last month</div>
          </div>
        ))}
      </div>
      <div style={{...s.card,marginBottom:16}}>
        <div style={s.cardTitle}>Monthly active users</div>
        <BarChart
          labels={["Jan","Feb","Mar","Apr","May","Jun"]}
          datasets={[{ data:[1200,1480,1690,1820,2100,2418], color:C.red600 }]}
          height={220}
        />
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={s.card}>
          <div style={s.cardTitle}>Docs drafted per week</div>
          <LineChart data={[2800,3100,2900,3600,4100,3900,4500,4830]} color={C.red500} height={160} />
        </div>
        <div style={s.card}>
          <div style={s.cardTitle}>Signups vs churn</div>
          <BarChart
            labels={["Jan","Feb","Mar","Apr","May","Jun"]}
            datasets={[
              { data:[210,290,310,280,380,418], color:C.red600 },
              { data:[40,55,48,62,70,58],       color:C.red200 },
            ]}
            height={160}
          />
          <div style={{display:"flex",gap:16,marginTop:8,fontSize:12,color:C.gray500}}>
            <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:2,background:C.red600,display:"inline-block"}}></span>Signups</span>
            <span style={{display:"flex",alignItems:"center",gap:4}}><span style={{width:10,height:10,borderRadius:2,background:C.red200,display:"inline-block"}}></span>Churn</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Page: Users ───────────────────────────────────────────────────────────────
function Users() {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("All plans");
  const filtered = USERS.filter(u =>
    (u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())) &&
    (planFilter === "All plans" || u.plan === planFilter)
  );
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Users</div><div style={s.sectionSub}>2,418 registered accounts</div></div>
        <button style={s.btnPrimary}>+ Invite user</button>
      </div>
      <div style={{display:"flex",gap:10,marginBottom:16}}>
        <input style={{...s.input,maxWidth:260}} placeholder="Search by name or email…" value={search} onChange={e=>setSearch(e.target.value)} />
        <select style={s.select} value={planFilter} onChange={e=>setPlanFilter(e.target.value)}>
          {["All plans","Starter","Pro","Team"].map(p=><option key={p}>{p}</option>)}
        </select>
      </div>
      <div style={{...s.card,padding:0}}>
        <table style={s.table}>
          <thead><tr>
            {["User","Plan","Status","Docs","Joined",""].map(h=><th key={h} style={s.th}>{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.map((u,i) => (
              <tr key={u.email} style={{cursor:"default"}}>
                <td style={s.td}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:26,height:26,borderRadius:"50%",background:AVATAR_COLORS[i%AVATAR_COLORS.length]+"22",color:AVATAR_COLORS[i%AVATAR_COLORS.length],display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:600,flexShrink:0}}>
                      {initials(u.name)}
                    </div>
                    <div>
                      <div style={{fontWeight:500,fontSize:13}}>{u.name}</div>
                      <div style={{fontSize:11,color:C.gray400}}>{u.email}</div>
                    </div>
                  </div>
                </td>
                <td style={s.td}>{planPill(u.plan)}</td>
                <td style={s.td}>{statusPill(u.status)}</td>
                <td style={s.td}>
                  <div style={{fontSize:13,fontWeight:500}}>{u.docs.toLocaleString()}</div>
                  <div style={s.usageBarTrack}>
                    <div style={{height:"100%",borderRadius:3,background:C.red600,width:`${Math.round(u.docs/1240*100)}%`}} />
                  </div>
                </td>
                <td style={{...s.td,color:C.gray400,fontSize:12}}>{u.joined}</td>
                <td style={s.td}><span style={{cursor:"pointer",color:C.gray400,fontSize:18}}>⋯</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Page: Documents ───────────────────────────────────────────────────────────
function Documents() {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All","NDA","Employment","Service","Corporate"];
  const filtered = activeTab === "All" ? DOCS : DOCS.filter(d => d.type === activeTab);
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Documents</div><div style={s.sectionSub}>All AI-drafted documents</div></div>
        <button style={s.btnPrimary}>↓ Export</button>
      </div>
      <div style={s.tabRow}>
        {tabs.map(t => <div key={t} style={s.tab(t===activeTab)} onClick={()=>setActiveTab(t)}>{t}</div>)}
      </div>
      <div style={{...s.card,padding:0}}>
        <table style={s.table}>
          <thead><tr>
            {["Document","Type","User","AI tokens","Created","Status"].map(h=><th key={h} style={s.th}>{h}</th>)}
          </tr></thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={6} style={{...s.td,textAlign:"center",color:C.gray400,padding:32}}>No documents match this filter</td></tr>
              : filtered.map((d,i) => (
                <tr key={i}>
                  <td style={s.td}><div style={{display:"flex",alignItems:"center",gap:8}}><span style={{color:C.red600}}>📄</span><span style={{fontWeight:500}}>{d.name}</span></div></td>
                  <td style={s.td}><span style={s.pillTrial}>{d.type}</span></td>
                  <td style={{...s.td,color:C.gray400,fontSize:12}}>{d.user}</td>
                  <td style={s.td}>{d.tokens}</td>
                  <td style={{...s.td,color:C.gray400,fontSize:12}}>{d.created}</td>
                  <td style={s.td}><span style={s.pillActive}>active</span></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Page: Billing ─────────────────────────────────────────────────────────────
function Billing() {
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Billing</div><div style={s.sectionSub}>Revenue and payment tracking</div></div>
        <button style={s.btnPrimary}>↓ Export invoices</button>
      </div>
      <div style={s.alert}><span>⚠</span> 3 payments are pending retry. <span style={{fontWeight:600,cursor:"pointer",textDecoration:"underline"}}>Retry all →</span></div>
      <div style={{...s.metricsGrid,gridTemplateColumns:"repeat(3,1fr)"}}>
        {[
          { label:"MRR",             value:"$38,240",  change:"+$2,410 this month",  up:true  },
          { label:"ARR",             value:"$458,880", change:"+6.7% vs last year",  up:true  },
          { label:"Failed payments", value:"3",        change:"$1,290 at risk",      up:false },
        ].map(m=>(
          <div key={m.label} style={s.metricCard}>
            <div style={s.metricLabel}>{m.label}</div>
            <div style={s.metricValue}>{m.value}</div>
            <div style={m.up?s.metricUp:s.metricDown}>{m.change}</div>
          </div>
        ))}
      </div>
      <div style={{...s.card,padding:0,marginTop:16}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.gray100}`,fontSize:14,fontWeight:600,color:C.gray900}}>Recent transactions</div>
        <table style={s.table}>
          <thead><tr>{["User","Plan","Amount","Date","Status"].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {BILLING.map((b,i)=>(
              <tr key={i}>
                <td style={{...s.td,fontSize:13}}>{b.user}</td>
                <td style={s.td}>{planPill(b.plan)}</td>
                <td style={{...s.td,fontWeight:500}}>{b.amount}</td>
                <td style={{...s.td,color:C.gray400,fontSize:12}}>{b.date}</td>
                <td style={s.td}>{statusPill(b.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Page: Plans ───────────────────────────────────────────────────────────────
function Plans() {
  const plans = [
    { name:"Starter", price:"$29", users:"1,402 active users", featured:false,
      features:["50 docs / month","5 templates","PDF export","Email support"] },
    { name:"Pro", price:"$79", users:"750 active users", featured:true,
      features:["Unlimited docs","All templates","DOCX + PDF export","Priority support","Version history"] },
    { name:"Team", price:"$199", users:"266 active users", featured:false,
      features:["Everything in Pro","10 seats","SSO / SAML","Audit logs","Dedicated CSM"] },
  ];
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Plans</div><div style={s.sectionSub}>Manage pricing tiers</div></div>
        <button style={s.btnPrimary}>+ New plan</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {plans.map(p => (
          <div key={p.name} style={s.planCard(p.featured)}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}}>
              <div style={{fontSize:15,fontWeight:600,color:C.gray900}}>{p.name}</div>
              {p.featured && <span style={{background:C.red100,color:C.red700,fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:8}}>Most popular</span>}
            </div>
            <div style={{fontSize:28,fontWeight:600,color:C.gray900,margin:"8px 0 2px"}}>{p.price} <span style={{fontSize:14,fontWeight:400,color:C.gray400}}>/month</span></div>
            <div style={{fontSize:12,color:C.gray400,marginBottom:14}}>{p.users}</div>
            {p.features.map(f=>(
              <div key={f} style={{display:"flex",alignItems:"center",gap:7,fontSize:13,color:C.gray500,marginBottom:6}}>
                <span style={{color:C.green,fontSize:14}}>✓</span>{f}
              </div>
            ))}
            <div style={{marginTop:16}}>
              <button style={p.featured ? s.btnPrimary : s.btn}>Edit plan</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Page: Settings ────────────────────────────────────────────────────────────
function Settings() {
  const [model, setModel] = useState(0);
  const [saved, setSaved] = useState(false);
  const models = [
    { name:"Claude Sonnet 4.6", desc:"Balanced speed & quality",  tag:"Default", tagStyle:{background:C.red100,color:C.red700} },
    { name:"Claude Opus 4.6",   desc:"Highest quality drafts",    tag:"Premium", tagStyle:{background:C.amberBg,color:C.amber} },
    { name:"Claude Haiku 4.5",  desc:"Fastest, lowest cost",      tag:"Fast",    tagStyle:{background:C.greenBg,color:C.green} },
  ];
  const flags = [
    { name:"Document versioning", desc:"Keep edit history per document",      on:true  },
    { name:"Clause library",      desc:"Enable reusable clause suggestions",  on:true  },
    { name:"eSignature integration", desc:"Docusign & HelloSign connectors",  on:false },
    { name:"AI audit trail",      desc:"Log all AI generations per user",     on:true  },
    { name:"Maintenance mode",    desc:"Block user access temporarily",       on:false },
  ];
  return (
    <div>
      <div style={s.sectionHeader}>
        <div><div style={s.sectionTitle}>Settings</div><div style={s.sectionSub}>Platform configuration</div></div>
        <button style={s.btnPrimary} onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),1500);}}>
          {saved ? "Saved ✓" : "Save changes"}
        </button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div>
          <div style={{...s.card,marginBottom:16}}>
            <div style={s.cardTitle}>General</div>
            {[["Platform name","DueDraft AI"],["Support email","support@duedraft.ai"]].map(([label,val])=>(
              <div key={label} style={{marginBottom:14}}>
                <div style={{fontSize:13,fontWeight:500,color:C.gray900,marginBottom:4}}>{label}</div>
                <input style={s.input} defaultValue={val} />
              </div>
            ))}
            <div>
              <div style={{fontSize:13,fontWeight:500,color:C.gray900,marginBottom:4}}>Default timezone</div>
              <select style={{...s.select,width:"100%"}}>
                {["UTC","America/New_York","Asia/Kolkata","Europe/London"].map(tz=><option key={tz}>{tz}</option>)}
              </select>
            </div>
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>AI model</div>
            <div style={{fontSize:12,color:C.gray400,marginBottom:12}}>Choose the default model for document generation</div>
            {models.map((m,i)=>(
              <div key={m.name} style={s.modelRow(model===i)} onClick={()=>setModel(i)}>
                <div style={s.radio(model===i)} />
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:500,color:C.gray900}}>{m.name}</div>
                  <div style={{fontSize:11,color:C.gray400}}>{m.desc}</div>
                </div>
                <span style={{...m.tagStyle,fontSize:10,fontWeight:600,padding:"2px 7px",borderRadius:8}}>{m.tag}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{...s.card,marginBottom:16}}>
            <div style={s.cardTitle}>Feature flags</div>
            {flags.map(f=>(
              <div key={f.name} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 0",borderTop:`1px solid ${C.gray100}`}}>
                <div>
                  <div style={{fontSize:13,fontWeight:500,color:C.gray900}}>{f.name}</div>
                  <div style={{fontSize:12,color:C.gray400}}>{f.desc}</div>
                </div>
                <Toggle initial={f.on} />
              </div>
            ))}
          </div>
          <div style={s.card}>
            <div style={s.cardTitle}>Token budget</div>
            <div style={{fontSize:12,color:C.gray400,marginBottom:12}}>Monthly caps per plan tier</div>
            {[["Starter","50k tokens",62],["Pro","200k tokens",78],["Team","Unlimited",100]].map(([name,cap,pct])=>(
              <div key={name} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4}}>
                  <span style={{color:C.gray500}}>{name}</span>
                  <span style={{fontWeight:500,color:C.gray900}}>{cap}</span>
                </div>
                <div style={s.usageBarTrack}>
                  <div style={{height:"100%",borderRadius:3,background:C.red600,width:`${pct}%`}} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
const PAGES = {
  dashboard:  { label:"Dashboard",  icon:"▦",  component: Dashboard  },
  analytics:  { label:"Analytics",  icon:"📈", component: Analytics  },
  users:      { label:"Users",      icon:"👥", badge:"2.4k", component: Users },
  documents:  { label:"Documents",  icon:"📁", component: Documents  },
  billing:    { label:"Billing",    icon:"💳", component: Billing    },
  plans:      { label:"Plans",      icon:"📦", component: Plans      },
  settings:   { label:"Settings",   icon:"⚙",  component: Settings   },
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const PageComponent = PAGES[page].component;

  return (
    <div style={{display:"flex",height:"100vh",overflow:"hidden",fontFamily:"system-ui,-apple-system,sans-serif",background:C.gray50}}>
      {/* Sidebar */}
      <aside style={s.sidebar}>
        <div style={s.sidebarLogo}>
          <div style={s.logoMark}>📄</div>
          <div>
            <div style={s.logoName}>DueDraft AI</div>
            <div style={s.logoSub}>Admin</div>
          </div>
        </div>

        <div style={s.navSection}>
          <div style={s.navLabel}>Overview</div>
          {["dashboard","analytics"].map(k=>(
            <NavItem key={k} label={PAGES[k].label} icon={PAGES[k].icon} active={page===k} onClick={()=>setPage(k)} />
          ))}
        </div>
        <div style={s.navSection}>
          <div style={s.navLabel}>Management</div>
          {["users","documents","billing"].map(k=>(
            <NavItem key={k} label={PAGES[k].label} icon={PAGES[k].icon} active={page===k} badge={PAGES[k].badge} onClick={()=>setPage(k)} />
          ))}
        </div>
        <div style={s.navSection}>
          <div style={s.navLabel}>System</div>
          {["plans","settings"].map(k=>(
            <NavItem key={k} label={PAGES[k].label} icon={PAGES[k].icon} active={page===k} onClick={()=>setPage(k)} />
          ))}
        </div>

        <div style={s.sidebarFooter}>
          <div style={{display:"flex",alignItems:"center",gap:9,padding:"6px 8px"}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:"rgba(255,255,255,0.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:600,color:C.white,flexShrink:0}}>JA</div>
            <div>
              <div style={{fontSize:12,fontWeight:500,color:C.white}}>Jamie Admin</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.45)"}}>Superadmin</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <header style={s.topbar}>
          <span style={s.topbarTitle}>{PAGES[page].label}</span>
          <div style={s.searchBox}>🔍 <span style={{color:C.gray300,fontSize:13}}>Search…</span></div>
          <div style={s.iconBtn}>
            🔔
            <span style={{width:7,height:7,borderRadius:"50%",background:C.red600,position:"absolute",top:5,right:5,border:`1.5px solid ${C.white}`}} />
          </div>
          <div style={s.iconBtn}>❓</div>
          <div style={s.avatar}>JA</div>
        </header>

        <main style={{flex:1,overflowY:"auto"}}>
          <div style={s.content}>
            <PageComponent onNav={setPage} />
          </div>
        </main>
      </div>
    </div>
  );
}
