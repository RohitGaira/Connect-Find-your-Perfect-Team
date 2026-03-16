/**
 * ConnecT — Full React App (Single File, No Build Step Required)
 * 
 * Uses: React 18 + React Router v6 + localStorage mock DB
 * Load via CDN: react, react-dom, react-router-dom from cdn.skypack.dev or esm.sh
 * 
 * Entry: <script type="module" src="App.jsx"></script>
 * or open App.html directly.
 *
 * ─────────────────────────────────────────────────────────────
 * NOTE: This file is the React equivalent of all 8 TSX pages.
 * For production, connect Supabase by replacing the mock DB
 * calls (localStorage) with the actual supabase client.
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useEffect, useRef, createContext, useContext } from "react";
import {
  BrowserRouter, Routes, Route, Link, NavLink, useNavigate, Navigate
} from "react-router-dom";

// ─── Design tokens (same as CSS vars) ─────────────────────────
const T = {
  primary: "#7c5cfc",
  accent:  "#f5a623",
  success: "#22d3a0",
  danger:  "#ff5e6c",
  bg:      "#0a0a0f",
  bgCard:  "#111118",
  text:    "#f0eeff",
  muted:   "#7b7a8e",
  soft:    "#b0afc4",
  border:  "rgba(255,255,255,0.08)",
};

// ─── Mock DB ───────────────────────────────────────────────────
const DB = {
  get: (k) => { try { return JSON.parse(localStorage.getItem("ct_" + k)); } catch { return null; } },
  set: (k, v) => localStorage.setItem("ct_" + k, JSON.stringify(v)),
  push: (k, item) => { const a = DB.get(k) || []; a.push(item); DB.set(k, a); return a; },
};

function seedMockData() {
  if (DB.get("seeded")) return;
  DB.set("teams", [
    { id: "t1", name: "CodeCraft",       project: "AI Study Assistant",        max_members: 5, member_count: 3, skills_needed: ["React","Python","ML"],           trust_score: 87 },
    { id: "t2", name: "PixelPioneers",   project: "UI/UX Hackathon 2024",      max_members: 4, member_count: 2, skills_needed: ["Figma","UI/UX","React"],          trust_score: 92 },
    { id: "t3", name: "DataWave",        project: "PBL: Real-time Analytics",  max_members: 6, member_count: 4, skills_needed: ["Python","MongoDB","Node.js"],     trust_score: 78 },
    { id: "t4", name: "CloudNative",     project: "DevOps PBL Project",        max_members: 5, member_count: 1, skills_needed: ["Node.js","PostgreSQL","TypeScript"],trust_score: 65 },
    { id: "t5", name: "NeuralNet",       project: "Hackathon: ML Challenge",   max_members: 4, member_count: 2, skills_needed: ["Python","ML","Brain"],            trust_score: 91 },
    { id: "t6", name: "FullStack Force", project: "E-Commerce PBL",            max_members: 5, member_count: 3, skills_needed: ["React","Node.js","MongoDB"],      trust_score: 74 },
  ]);
  DB.set("conversations", [
    { id: "c1", name: "CodeCraft Team", is_group: true },
    { id: "c2", name: "Priya Sharma",   is_group: false },
    { id: "c3", name: "PixelPioneers",  is_group: true },
  ]);
  DB.set("messages", {
    c1: [
      { id: "m1", content: "Hey team! Meeting at 5pm today?",              sender_id: "u2", sender_name: "Arjun", created_at: new Date(Date.now()-3600000).toISOString() },
      { id: "m2", content: "Sure! Should we review the ML model?",         sender_id: "u3", sender_name: "Priya", created_at: new Date(Date.now()-3400000).toISOString() },
      { id: "m3", content: "Yeah. Push commits before.",                   sender_id: "u2", sender_name: "Arjun", created_at: new Date(Date.now()-3000000).toISOString() },
    ],
    c2: [
      { id: "m4", content: "Did you finish the database schema?",          sender_id: "u2", sender_name: "Priya", created_at: new Date(Date.now()-7200000).toISOString() },
      { id: "m5", content: "Almost! Should be done tonight.",              sender_id: "self", sender_name: "You", created_at: new Date(Date.now()-7000000).toISOString() },
    ],
    c3: [
      { id: "m6", content: "Wireframes are looking 🔥",                    sender_id: "u4", sender_name: "Riya", created_at: new Date(Date.now()-1800000).toISOString() },
    ],
  });
  DB.set("skills", [
    { id: "s1", name: "React",       level: 82 },
    { id: "s2", name: "Python",      level: 74 },
    { id: "s3", name: "Node.js",     level: 68 },
    { id: "s4", name: "UI/UX Design",level: 55 },
  ]);
  DB.set("pending_reviews", [
    { user_id: "u2", team_id: "t1", team_name: "CodeCraft", project: "AI Study Assistant", name: "Arjun Mehta" },
    { user_id: "u3", team_id: "t1", team_name: "CodeCraft", project: "AI Study Assistant", name: "Priya Sharma" },
  ]);
  DB.set("completed_reviews", []);
  DB.set("join_requests", []);
  DB.set("seeded", true);
}
seedMockData();

// ─── Auth Context ──────────────────────────────────────────────
const AuthCtx = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(() => DB.get("user"));

  const signIn = async (email, password) => {
    const reg = DB.get("registered_user");
    if (reg && reg.email === email && reg.password !== password)
      return { error: { message: "Incorrect password." } };
    const u = reg?.email === email ? reg : { id: "self", email, name: email.split("@")[0], trust_score: 72 };
    DB.set("user", u);
    setUser(u);
    return { error: null };
  };

  const signUp = async (email, password, fullName) => {
    const u = { id: "self", email, password, name: fullName, trust_score: 50, bio: "", github_connected: false };
    DB.set("registered_user", u);
    return { error: null };
  };

  const signOut = () => { localStorage.removeItem("ct_user"); setUser(null); };

  return <AuthCtx.Provider value={{ user, signIn, signUp, signOut }}>{children}</AuthCtx.Provider>;
}
const useAuth = () => useContext(AuthCtx);

// ─── Helpers ───────────────────────────────────────────────────
const initials = (name = "") => name.split(" ").map(n => n[0] || "").join("").toUpperCase().slice(0, 2) || "??";
const fmtTime  = (iso) => new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
const fmtDate  = (iso) => new Date(iso).toLocaleDateString();

// ─── Toast ─────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState([]);
  const add = (title, desc = "", type = "success") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, desc, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };
  const ToastContainer = () => (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:10 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding:"14px 20px", borderRadius:14, background:T.bgCard,
          border:`1px solid ${T.border}`, borderLeft: `3px solid ${t.type === "error" ? T.danger : T.success}`,
          boxShadow:"0 12px 48px rgba(124,92,252,0.2)", maxWidth:320, animation:"slideIn 0.3s ease",
        }}>
          <div style={{ fontWeight:600, marginBottom:2 }}>{t.title}</div>
          {t.desc && <div style={{ fontSize:"0.82rem", color:T.muted }}>{t.desc}</div>}
        </div>
      ))}
    </div>
  );
  return { toast: add, ToastContainer };
}

// ─── Shared UI ─────────────────────────────────────────────────
const Btn = ({ children, variant="primary", size="md", style={}, ...props }) => {
  const styles = {
    primary: { background:"linear-gradient(135deg,#7c5cfc,#5b8af5)", color:"#fff", border:"none",
                boxShadow:"0 4px 16px rgba(124,92,252,0.3)" },
    ghost:   { background:"transparent", color:T.soft, border:`1px solid ${T.border}` },
  };
  const sizes = {
    sm: { padding:"7px 16px", fontSize:"0.82rem", borderRadius:10 },
    md: { padding:"10px 22px", fontSize:"0.88rem", borderRadius:14 },
    lg: { padding:"14px 32px", fontSize:"1rem",   borderRadius:20 },
  };
  return (
    <button style={{ display:"inline-flex", alignItems:"center", gap:8, fontFamily:"inherit",
      fontWeight:600, cursor:"pointer", transition:"all 0.22s", ...styles[variant], ...sizes[size], ...style }} {...props}>
      {children}
    </button>
  );
};

const Avatar = ({ name, size=44, radius=10 }) => (
  <div style={{
    width:size, height:size, borderRadius:radius,
    background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
    display:"flex", alignItems:"center", justifyContent:"center",
    color:"#fff", fontWeight:700, fontSize: size * 0.3, flexShrink:0,
    fontFamily:"'Syne',sans-serif",
  }}>{initials(name)}</div>
);

const Card = ({ children, style={}, hover=true, ...props }) => (
  <div style={{
    background:T.bgCard, border:`1px solid ${T.border}`, borderRadius:20,
    boxShadow:"0 4px 24px rgba(0,0,0,0.35)", transition:"all 0.22s",
    ...style,
  }} {...props}>{children}</div>
);

const Input = ({ icon, rightEl, style={}, ...props }) => (
  <div style={{ position:"relative" }}>
    {icon && <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)",
      color:T.muted, display:"flex", alignItems:"center", pointerEvents:"none" }}>{icon}</span>}
    <input style={{
      width:"100%", padding: icon ? "12px 16px 12px 42px" : "12px 16px",
      background:"rgba(255,255,255,0.04)", border:`1px solid ${T.border}`,
      borderRadius:14, color:T.text, fontSize:"0.9rem", fontFamily:"inherit",
      outline:"none", transition:"all 0.22s", boxSizing:"border-box", ...style,
    }}
    onFocus={e => { e.target.style.borderColor = T.primary; e.target.style.background = "rgba(124,92,252,0.06)"; }}
    onBlur={e  => { e.target.style.borderColor = T.border;  e.target.style.background = "rgba(255,255,255,0.04)"; }}
    {...props} />
    {rightEl && <span style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)" }}>{rightEl}</span>}
  </div>
);

// ─── Navbar ────────────────────────────────────────────────────
function Navbar() {
  const { user, signOut } = useAuth();
  const navStyle = {
    position:"fixed", top:0, left:0, right:0, zIndex:100,
    padding:"0 32px", height:64, display:"flex", alignItems:"center",
    justifyContent:"space-between",
    background:"rgba(10,10,15,0.8)", backdropFilter:"blur(20px)",
    borderBottom:`1px solid ${T.border}`,
  };
  const links = [
    { to:"/dashboard", label:"Discover" },
    { to:"/messages",  label:"Messages" },
    { to:"/reviews",   label:"Reviews" },
    { to:"/profile",   label:"Profile" },
  ];
  return (
    <nav style={navStyle}>
      <Link to="/" style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none",
        fontFamily:"'Syne',sans-serif", fontSize:"1.3rem", fontWeight:800, color:T.text }}>
        <div style={{ width:36, height:36, borderRadius:10, background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem" }}>👥</div>
        Connec<span style={{ background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>T</span>
      </Link>

      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
        {user && links.map(l => (
          <NavLink key={l.to} to={l.to} style={({ isActive }) => ({
            padding:"7px 14px", borderRadius:8, textDecoration:"none",
            color: isActive ? T.text : T.soft, fontSize:"0.88rem", fontWeight:500,
            background: isActive ? "rgba(255,255,255,0.06)" : "transparent",
            transition:"all 0.22s",
          })}>{l.label}</NavLink>
        ))}
      </div>

      <div style={{ display:"flex", gap:10 }}>
        {user
          ? <Btn variant="ghost" size="sm" onClick={signOut}>Sign Out</Btn>
          : <>
              <Link to="/login"><Btn variant="ghost" size="sm">Sign In</Btn></Link>
              <Link to="/signup"><Btn size="sm">Get Started</Btn></Link>
            </>
        }
      </div>
    </nav>
  );
}

// ─── Index Page ────────────────────────────────────────────────
function IndexPage() {
  const gradText = { background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
    WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" };
  const features = [
    { icon:"🎯", title:"Smart Skill Matching", desc:"Our algorithm connects you with teammates whose skills complement yours." },
    { icon:"⭐", title:"Trust Score System", desc:"Earn trust through peer reviews and consistent contributions." },
    { icon:"💬", title:"Built-in Messaging", desc:"Chat with your team in real-time — all in one place." },
    { icon:"🔍", title:"Team Discovery", desc:"Browse open teams by skill needs, project type, or hackathon." },
    { icon:"📊", title:"Calibrated Reviews", desc:"Multi-criteria peer reviews that are fair and meaningful." },
    { icon:"🛡️", title:"GitHub Verification", desc:"Connect GitHub to verify skills with real contribution data." },
  ];
  return (
    <div style={{ minHeight:"100vh", paddingTop:64 }}>
      {/* Hero */}
      <div style={{ padding:"80px 0 60px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{
          position:"absolute", width:600, height:600, borderRadius:"50%",
          background:"radial-gradient(circle,rgba(124,92,252,0.15),transparent 70%)",
          top:-100, left:"50%", transform:"translateX(-50%)", pointerEvents:"none",
        }}/>
        <div style={{ position:"relative" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:8,
            background:"rgba(124,92,252,0.15)", border:"1px solid rgba(124,92,252,0.3)",
            borderRadius:99, padding:"6px 16px", fontSize:"0.8rem", fontWeight:600,
            color:T.primary, marginBottom:24 }}>✦ Built for BTech students</div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"clamp(2rem,5vw,3.5rem)",
            marginBottom:20, lineHeight:1.15 }}>
            Find Your <span style={gradText}>Dream Team</span><br/>Build Something Epic
          </h1>
          <p style={{ color:T.soft, fontSize:"1.1rem", maxWidth:500, margin:"0 auto 36px" }}>
            ConnecT matches you with the right teammates based on skills, trust scores, and shared goals.
          </p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <Link to="/signup"><Btn size="lg">Get Started Free →</Btn></Link>
            <Link to="/dashboard"><Btn variant="ghost" size="lg">Browse Teams</Btn></Link>
          </div>
        </div>
        <div style={{ display:"flex", justifyContent:"center", gap:48, marginTop:64,
          paddingTop:48, borderTop:`1px solid ${T.border}`, flexWrap:"wrap" }}>
          {[["500+","Students Connected"],["120+","Teams Formed"],["95%","Satisfaction Rate"],["40+","Hackathons Won"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"2rem", fontWeight:800, ...gradText }}>{n}</div>
              <div style={{ fontSize:"0.83rem", color:T.muted, marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div style={{ padding:"80px 0" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px" }}>
          <div style={{ textAlign:"center", marginBottom:48 }}>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700 }}>
              Everything you need to <span style={gradText}>build great teams</span>
            </h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:24 }}>
            {features.map(f => (
              <Card key={f.title} style={{ padding:28 }}>
                <div style={{ width:48, height:48, borderRadius:12, background:"rgba(124,92,252,0.15)",
                  border:"1px solid rgba(124,92,252,0.25)", display:"flex", alignItems:"center",
                  justifyContent:"center", fontSize:"1.4rem", marginBottom:18 }}>{f.icon}</div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", marginBottom:10 }}>{f.title}</h3>
                <p style={{ color:T.muted, fontSize:"0.9rem" }}>{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ padding:"80px 0", borderTop:`1px solid ${T.border}` }}>
        <div style={{ maxWidth:1200, margin:"0 auto", padding:"0 24px", textAlign:"center" }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, marginBottom:48 }}>
            From signup to <span style={gradText}>building</span> in 3 steps
          </h2>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:32 }}>
            {[
              { n:"1", t:"Create Your Profile", d:"Add skills, connect GitHub, set goals — takes 3 minutes." },
              { n:"2", t:"Discover or Create a Team", d:"Browse teams or create your own and invite others." },
              { n:"3", t:"Build & Get Reviewed", d:"Collaborate, ship your project, earn peer reviews." },
            ].map(s => (
              <div key={s.n} style={{ textAlign:"center" }}>
                <div style={{ width:56, height:56, borderRadius:"50%",
                  background:"linear-gradient(135deg,#7c5cfc,#5b8af5)", color:"#fff",
                  fontFamily:"'Syne',sans-serif", fontSize:"1.3rem", fontWeight:800,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  margin:"0 auto 18px", boxShadow:"0 4px 20px rgba(124,92,252,0.35)" }}>{s.n}</div>
                <h3 style={{ fontFamily:"'Syne',sans-serif", marginBottom:8 }}>{s.t}</h3>
                <p style={{ color:T.muted, fontSize:"0.88rem" }}>{s.d}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop:48 }}>
            <Link to="/signup"><Btn size="lg">Join ConnecT Today →</Btn></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Login Page ────────────────────────────────────────────────
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { toast, ToastContainer } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) { toast("Login failed", error.message, "error"); }
    else { toast("Welcome back! 🎉", "Redirecting…"); setTimeout(() => navigate("/dashboard"), 900); }
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <Card style={{ width:"100%", maxWidth:440, padding:40 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:20 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem" }}>👥</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.5rem", fontWeight:800, color:T.text }}>
              Connec<span style={{ background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>T</span>
            </span>
          </div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:6 }}>Welcome back</h2>
          <p style={{ color:T.muted, fontSize:"0.9rem" }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>Email</label>
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@university.edu" icon="✉" />
          </div>
          <div style={{ marginBottom:20 }}>
            <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>Password</label>
            <Input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
              required placeholder="••••••••" icon="🔒"
              rightEl={<button type="button" onClick={() => setShowPw(!showPw)}
                style={{ background:"none", border:"none", color:T.muted, cursor:"pointer", fontSize:"0.9rem" }}>
                {showPw ? "🙈" : "👁️"}</button>} />
          </div>
          <Btn type="submit" disabled={loading} style={{ width:"100%", justifyContent:"center" }}>
            {loading ? "Signing in…" : "Sign In"}
          </Btn>
        </form>

        <p style={{ textAlign:"center", marginTop:24, fontSize:"0.88rem", color:T.muted }}>
          Don't have an account? <Link to="/signup" style={{ color:T.primary, fontWeight:600 }}>Sign up</Link>
        </p>
      </Card>
      <ToastContainer />
    </div>
  );
}

// ─── Signup Page ───────────────────────────────────────────────
function SignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const { toast, ToastContainer } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signUp(email, password, fullName);
    setLoading(false);
    if (error) { toast("Signup failed", error.message, "error"); }
    else { toast("Account created! 🎉", "Please sign in."); setTimeout(() => navigate("/login"), 1000); }
  };

  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", padding:24 }}>
      <Card style={{ width:"100%", maxWidth:440, padding:40 }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:20 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
              display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.2rem" }}>👥</div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.5rem", fontWeight:800, color:T.text }}>
              Connec<span style={{ background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>T</span>
            </span>
          </div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:6 }}>Create your account</h2>
          <p style={{ color:T.muted, fontSize:"0.9rem" }}>Join ConnecT and find your team</p>
        </div>

        <form onSubmit={handleSubmit}>
          {[
            { label:"Full Name", type:"text", val:fullName, set:setFullName, ph:"Rohit Bisht", icon:"👤" },
            { label:"Email", type:"email", val:email, set:setEmail, ph:"you@university.edu", icon:"✉" },
          ].map(f => (
            <div key={f.label} style={{ marginBottom:18 }}>
              <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>{f.label}</label>
              <Input type={f.type} value={f.val} onChange={e => f.set(e.target.value)} required placeholder={f.ph} icon={f.icon} />
            </div>
          ))}
          <div style={{ marginBottom:20 }}>
            <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>Password</label>
            <Input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
              required minLength={6} placeholder="••••••••" icon="🔒"
              rightEl={<button type="button" onClick={() => setShowPw(!showPw)}
                style={{ background:"none", border:"none", color:T.muted, cursor:"pointer", fontSize:"0.9rem" }}>
                {showPw ? "🙈" : "👁️"}</button>} />
          </div>
          <Btn type="submit" disabled={loading} style={{ width:"100%", justifyContent:"center" }}>
            {loading ? "Creating…" : "Create Account"}
          </Btn>
        </form>
        <p style={{ textAlign:"center", marginTop:24, fontSize:"0.88rem", color:T.muted }}>
          Already have an account? <Link to="/login" style={{ color:T.primary, fontWeight:600 }}>Sign in</Link>
        </p>
      </Card>
      <ToastContainer />
    </div>
  );
}

// ─── Dashboard Page ────────────────────────────────────────────
function DashboardPage() {
  const [teams, setTeams] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const { toast, ToastContainer } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    setTimeout(() => { setTeams(DB.get("teams") || []); setLoading(false); }, 500);
  }, []);

  const filtered = teams.filter(t => {
    const q = search.toLowerCase();
    const ms = !q || t.name.toLowerCase().includes(q) || t.project.toLowerCase().includes(q) ||
      (t.skills_needed || []).some(s => s.toLowerCase().includes(q));
    const mf = filter === "all" ||
      (filter === "hackathon" && t.project.toLowerCase().includes("hackathon")) ||
      (filter === "pbl" && t.project.toLowerCase().includes("pbl"));
    return ms && mf;
  });

  const handleJoin = (teamId, teamName) => {
    if (!user) { toast("Login required", "Sign in to join a team.", "error"); return; }
    const reqs = DB.get("join_requests") || [];
    if (reqs.find(r => r.team_id === teamId)) {
      toast("Already requested", "You've already sent a request."); return;
    }
    DB.push("join_requests", { team_id: teamId, user_id: "self", created_at: new Date().toISOString() });
    toast("Request sent! 🎉", `${teamName} leader will review your request.`);
  };

  const skillColors = { React:"#61dafb", Python:"#3572A5", ML:"#ff6b6b", "Node.js":"#3c873a",
    Figma:"#f24e1e", "UI/UX":"#a259ff", MongoDB:"#4db33d", PostgreSQL:"#336791", TypeScript:"#3178c6" };

  return (
    <div style={{ minHeight:"100vh", paddingTop:64 }}>
      <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 24px 80px" }}>
        <div style={{ marginBottom:32 }}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, marginBottom:8 }}>
            Discover <span style={{ background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Teams</span>
          </h1>
          <p style={{ color:T.muted }}>Find your perfect match based on skills and goals</p>
        </div>

        <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:24 }}>
          <div style={{ flex:1, minWidth:220, position:"relative" }}>
            <span style={{ position:"absolute", left:16, top:"50%", transform:"translateY(-50%)", color:T.muted }}>🔍</span>
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search teams, skills, projects…" style={{ paddingLeft:44 }} />
          </div>
          <div style={{ display:"flex", gap:8 }}>
            {["all","hackathon","pbl"].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding:"10px 20px", borderRadius:12, fontSize:"0.85rem", fontWeight:600, cursor:"pointer",
                border: filter === f ? "none" : `1px solid ${T.border}`,
                background: filter === f ? "linear-gradient(135deg,#7c5cfc,#5b8af5)" : "rgba(255,255,255,0.04)",
                color: filter === f ? "#fff" : T.muted, fontFamily:"inherit",
              }}>{f === "all" ? "All" : f === "hackathon" ? "Hackathons" : "PBL"}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div style={{ display:"flex", justifyContent:"center", padding:80 }}>
            <div style={{ width:36, height:36, borderRadius:"50%", border:`3px solid ${T.border}`,
              borderTopColor:T.primary, animation:"spin 0.7s linear infinite" }} />
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign:"center", padding:"60px 20px", color:T.muted }}>
            <div style={{ fontSize:"2.5rem", marginBottom:16, opacity:0.4 }}>👥</div>
            <p>No teams found. Create a team to get started!</p>
          </div>
        ) : (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:20 }}>
            {filtered.map((team, i) => (
              <Card key={team.id} style={{ padding:24, transition:"all 0.22s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(124,92,252,0.35)";
                  e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.querySelector(".join-btn").style.opacity = "1"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = T.border;
                  e.currentTarget.style.transform = "none"; e.currentTarget.querySelector(".join-btn").style.opacity = "0"; }}>
                <h3 style={{ fontFamily:"'Syne',sans-serif", marginBottom:4 }}>{team.name}</h3>
                <p style={{ fontSize:"0.85rem", color:T.muted, marginBottom:14 }}>{team.project}</p>
                <div style={{ display:"flex", gap:16, marginBottom:16, fontSize:"0.83rem", color:T.muted }}>
                  <span>👥 {team.member_count}/{team.max_members || 5}</span>
                  <span style={{ color:T.accent }}>⭐ Trust: {team.trust_score}</span>
                </div>
                <p style={{ fontSize:"0.72rem", color:T.muted, fontWeight:600, letterSpacing:"0.08em",
                  textTransform:"uppercase", marginBottom:8 }}>Skills Needed</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
                  {(team.skills_needed || []).map(s => (
                    <span key={s} style={{ padding:"4px 10px", borderRadius:8,
                      background:"rgba(255,255,255,0.05)", border:`1px solid ${T.border}`,
                      fontSize:"0.78rem", color:T.soft }}>⚡ {s}</span>
                  ))}
                </div>
                <Btn className="join-btn" onClick={() => handleJoin(team.id, team.name)}
                  style={{ width:"100%", justifyContent:"center", opacity:0, transition:"opacity 0.22s" }}>
                  Request to Join
                </Btn>
              </Card>
            ))}
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}

// ─── Messages Page ─────────────────────────────────────────────
function MessagesPage() {
  const { user } = useAuth();
  const [convs] = useState(DB.get("conversations") || []);
  const [allMsgs, setAllMsgs] = useState(DB.get("messages") || {});
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [newMsg, setNewMsg] = useState("");
  const endRef = useRef(null);

  const activeConv = convs.find(c => c.id === selectedId);
  const msgs = selectedId ? (allMsgs[selectedId] || []) : [];
  const filteredConvs = convs.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs.length]);

  const sendMessage = () => {
    if (!newMsg.trim() || !selectedId) return;
    const msg = { id:"m_"+Date.now(), content:newMsg.trim(), sender_id:"self",
      sender_name: user?.name || "You", created_at:new Date().toISOString() };
    const updated = { ...allMsgs, [selectedId]: [...(allMsgs[selectedId] || []), msg] };
    setAllMsgs(updated);
    DB.set("messages", updated);
    setNewMsg("");
  };

  return (
    <div style={{ height:"100vh", display:"flex", flexDirection:"column", paddingTop:64 }}>
      <div style={{ flex:1, display:"flex", overflow:"hidden" }}>
        {/* Sidebar */}
        <div style={{ width:300, flexShrink:0, borderRight:`1px solid ${T.border}`,
          background:T.bgCard, display:"flex", flexDirection:"column" }}>
          <div style={{ padding:20, borderBottom:`1px solid ${T.border}` }}>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.1rem", marginBottom:12 }}>Messages</h2>
            <Input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search conversations…" icon="🔍" style={{ fontSize:"0.85rem" }} />
          </div>
          <div style={{ flex:1, overflowY:"auto" }}>
            {filteredConvs.length === 0 ? (
              <div style={{ padding:"32px 16px", textAlign:"center", color:T.muted, fontSize:"0.85rem" }}>
                No conversations yet. Join a team!
              </div>
            ) : filteredConvs.map(c => (
              <div key={c.id} onClick={() => setSelectedId(c.id)}
                style={{ display:"flex", alignItems:"center", gap:12, padding:"14px 20px",
                  cursor:"pointer", transition:"background 0.15s",
                  background: selectedId === c.id ? "rgba(124,92,252,0.12)" : "transparent",
                  borderRight: selectedId === c.id ? `2px solid ${T.primary}` : "2px solid transparent",
                }}
                onMouseEnter={e => { if (selectedId !== c.id) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                onMouseLeave={e => { if (selectedId !== c.id) e.currentTarget.style.background = "transparent"; }}>
                <Avatar name={c.name} size={44} radius={10} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:"0.9rem", color:T.text,
                    overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{c.name}</div>
                  <div style={{ fontSize:"0.78rem", color:T.muted }}>
                    {c.is_group ? "Group chat" : "Direct message"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div style={{ flex:1, display:"flex", flexDirection:"column" }}>
          {activeConv ? (<>
            <div style={{ padding:"14px 24px", borderBottom:`1px solid ${T.border}`, background:T.bgCard,
              display:"flex", alignItems:"center", gap:12 }}>
              <Avatar name={activeConv.name} size={40} radius={10} />
              <div>
                <div style={{ fontWeight:600, fontSize:"0.95rem" }}>{activeConv.name}</div>
                <div style={{ fontSize:"0.75rem", color:T.muted }}>
                  {activeConv.is_group ? "Group chat" : "Direct message"}
                </div>
              </div>
            </div>

            <div style={{ flex:1, overflowY:"auto", padding:24, display:"flex", flexDirection:"column", gap:16 }}>
              {msgs.map(m => {
                const isMe = m.sender_id === "self";
                return (
                  <div key={m.id} style={{ display:"flex", alignItems:"flex-end", gap:8,
                    flexDirection: isMe ? "row-reverse" : "row" }}>
                    {!isMe && <Avatar name={m.sender_name} size={32} radius={8} />}
                    <div>
                      {!isMe && activeConv.is_group && (
                        <div style={{ fontSize:"0.72rem", fontWeight:600, color:T.primary, marginBottom:3, opacity:0.8 }}>
                          {m.sender_name}
                        </div>
                      )}
                      <div style={{
                        maxWidth:360, padding:"10px 16px", borderRadius:18, fontSize:"0.9rem", lineHeight:1.5,
                        borderBottomRightRadius: isMe ? 4 : 18, borderBottomLeftRadius: isMe ? 18 : 4,
                        background: isMe ? "linear-gradient(135deg,#7c5cfc,#5b8af5)" : "rgba(255,255,255,0.06)",
                        color: isMe ? "#fff" : T.text,
                      }}>
                        {m.content}
                        <div style={{ fontSize:"0.72rem", marginTop:4,
                          color: isMe ? "rgba(255,255,255,0.5)" : T.muted }}>{fmtTime(m.created_at)}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={endRef} />
            </div>

            <div style={{ padding:"16px 24px", borderTop:`1px solid ${T.border}`, background:T.bgCard,
              display:"flex", gap:10, alignItems:"flex-end" }}>
              <textarea value={newMsg} onChange={e => setNewMsg(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Type a message…" rows={1}
                style={{ flex:1, background:"rgba(255,255,255,0.04)", border:`1px solid ${T.border}`,
                  borderRadius:14, color:T.text, padding:"10px 16px", fontSize:"0.9rem",
                  resize:"none", maxHeight:120, fontFamily:"inherit", outline:"none" }} />
              <button onClick={sendMessage} disabled={!newMsg.trim()}
                style={{ width:44, height:44, borderRadius:12, border:"none", cursor:"pointer",
                  background:"linear-gradient(135deg,#7c5cfc,#5b8af5)", color:"#fff",
                  display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.1rem",
                  opacity: newMsg.trim() ? 1 : 0.4, transition:"all 0.2s", flexShrink:0 }}>➤</button>
            </div>
          </>) : (
            <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", color:T.muted }}>
              <div style={{ textAlign:"center" }}>
                <div style={{ fontSize:"2rem", marginBottom:12 }}>💬</div>
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Profile Page ──────────────────────────────────────────────
function ProfilePage() {
  const { user } = useAuth();
  const [skills] = useState(DB.get("skills") || []);
  const [reviews] = useState(DB.get("completed_reviews") || []);
  const profile = { ...user, ...(DB.get("registered_user") || {}) };
  const name = profile.name || profile.full_name || "Student";
  const bio = profile.bio || "No bio yet.";

  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editBio, setEditBio] = useState(bio === "No bio yet." ? "" : bio);
  const [, setTick] = useState(0);
  const { toast, ToastContainer } = useToast();

  const handleEditClick = () => {
    setEditName(name);
    setEditBio(profile.bio || "");
    setIsEditing(true);
  };

  const handleSave = () => {
    if(!editName.trim()) { toast("Error", "Name cannot be empty", "error"); return; }
    
    const sessionUser = DB.get("user") || {};
    const regUser = DB.get("registered_user") || {};
    const newName = editName.trim();
    const newBio = editBio.trim();
    
    const updatedUser = { ...sessionUser, name: newName, bio: newBio };
    DB.set("user", updatedUser);
    localStorage.setItem("ct_user", JSON.stringify(updatedUser));
    
    if (regUser.email === sessionUser.email || !sessionUser.email) {
      DB.set("registered_user", { ...regUser, name: newName, bio: newBio });
    }
    
    setIsEditing(false);
    toast("Profile Updated", "Your profile has been updated.", "success");
    setTick(t => t + 1);
  };

  return (
    <div style={{ minHeight:"100vh", paddingTop:64 }}>
      <div style={{ maxWidth:860, margin:"0 auto", padding:"48px 24px 80px" }}>

        {/* Header */}
        <div style={{ display:"flex", gap:24, marginBottom:40, flexWrap:"wrap" }}>
          <Avatar name={name} size={96} radius={20} />
          <div style={{ flex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap", marginBottom:6 }}>
              <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800 }}>{name}</h1>
              {profile.github_connected && (
                <span style={{ padding:"4px 12px", borderRadius:99, background:"rgba(34,211,160,0.15)",
                  color:T.success, fontSize:"0.75rem", fontWeight:600 }}>🛡️ Verified</span>
              )}
            </div>
            <p style={{ color:T.muted, marginBottom:12 }}>{profile.bio || "No bio yet."}</p>
            <div style={{ display:"flex", gap:20, flexWrap:"wrap", fontSize:"0.88rem", color:T.muted }}>
              <span>🐙 {profile.github_connected ? <span style={{ color:T.primary }}>GitHub Connected</span> : "GitHub Not Connected"}</span>
              <span>⭐ Trust Score: <strong style={{ color:T.text }}>{profile.trust_score || 72}</strong></span>
              <span>🏆 {reviews.length} Reviews</span>
            </div>
          </div>
          <Btn variant="ghost" size="sm" onClick={handleEditClick}>✏️ Edit Profile</Btn>
        </div>

        {/* Skills */}
        <div style={{ marginBottom:40 }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:20 }}>Skills & Trust Levels</h2>
          {skills.length === 0 ? (
            <p style={{ color:T.muted }}>No skills added yet.</p>
          ) : (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))", gap:16 }}>
              {skills.map(s => (
                <Card key={s.id} style={{ padding:18 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
                    <span style={{ fontWeight:600, fontSize:"0.9rem" }}>⚡ {s.name}</span>
                    <span style={{ fontSize:"0.82rem", color:T.muted }}>{s.level}%</span>
                  </div>
                  <div style={{ height:6, borderRadius:99, background:"rgba(255,255,255,0.07)", overflow:"hidden" }}>
                    <div style={{ height:"100%", borderRadius:99, width:`${s.level}%`,
                      background:"linear-gradient(135deg,#7c5cfc,#5b8af5)", transition:"width 0.8s" }} />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
            📈 Peer Review History
          </h2>
          {reviews.length === 0 ? (
            <p style={{ color:T.muted }}>No peer reviews received yet.</p>
          ) : reviews.map(r => {
            const avg = ((r.technical_contribution + r.communication + r.problem_solving + r.reliability + r.code_quality) / 5).toFixed(1);
            return (
              <Card key={r.id} style={{ padding:20, marginBottom:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <h3 style={{ marginBottom:4 }}>{r.team_name || "Project"}</h3>
                  <p style={{ fontSize:"0.82rem", color:T.muted }}>{fmtDate(r.submitted_at)}</p>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.8rem", fontWeight:800, color:T.primary }}>{avg}</div>
                  <p style={{ fontSize:"0.75rem", color:T.muted }}>Calibration Score</p>
                </div>
              </Card>
            );
          })}
        </div>

        {isEditing && (
          <div style={{
            position: "fixed", inset: 0, zIndex: 1000,
            background: "rgba(10,10,15,0.8)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)",
            display: "flex", alignItems: "center", justifyContent: "center", padding: 24
          }}>
            <Card style={{ width: "100%", maxWidth: 480, padding: 32, transform: "scale(1)", transition: "all 0.2s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "1.3rem", margin: 0 }}>Edit Profile</h3>
                <button onClick={() => setIsEditing(false)} style={{ background: "none", border: "none", fontSize: "1.8rem", lineHeight: 1, color: T.muted, cursor: "pointer" }}>&times;</button>
              </div>
              <div style={{ marginBottom: 32 }}>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>Full Name</label>
                  <Input type="text" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Your name" icon="👤" />
                </div>
                <div style={{ marginBottom: 18 }}>
                  <label style={{ display:"block", marginBottom:7, fontSize:"0.83rem", fontWeight:600, color:T.soft, textTransform:"uppercase", letterSpacing:"0.06em" }}>Bio</label>
                  <Input type="text" value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Short bio about yourself" icon="📝" />
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
                <Btn variant="ghost" onClick={() => setIsEditing(false)}>Cancel</Btn>
                <Btn variant="primary" onClick={handleSave}>Save Changes</Btn>
              </div>
            </Card>
          </div>
        )}

      </div>
      <ToastContainer />
    </div>
  );
}

// ─── Reviews Page ──────────────────────────────────────────────
function ReviewsPage() {
  const [pending, setPending] = useState(DB.get("pending_reviews") || []);
  const [completed, setCompleted] = useState(DB.get("completed_reviews") || []);
  const [active, setActive] = useState(null);
  const [ratings, setRatings] = useState({});
  const { toast, ToastContainer } = useToast();

  const CRITERIA = [
    { key:"technical_contribution", label:"Technical Contribution" },
    { key:"communication",          label:"Communication & Collaboration" },
    { key:"problem_solving",        label:"Problem Solving" },
    { key:"reliability",            label:"Reliability & Deadlines" },
    { key:"code_quality",           label:"Code Quality" },
  ];

  const submitReview = (r) => {
    if (CRITERIA.some(c => !(ratings[c.key] >= 1))) {
      toast("Incomplete", "Please rate all 5 criteria.", "error"); return;
    }
    const review = {
      id:"rev_"+Date.now(), reviewee_id:r.user_id, team_id:r.team_id,
      team_name:r.team_name, reviewee_name:r.name, submitted_at:new Date().toISOString(),
      ...Object.fromEntries(CRITERIA.map(c => [c.key, ratings[c.key]])),
    };
    const newCompleted = [review, ...completed];
    const newPending = pending.filter(p => !(p.user_id === r.user_id && p.team_id === r.team_id));
    setCompleted(newCompleted); setPending(newPending); setRatings({}); setActive(null);
    DB.set("completed_reviews", newCompleted); DB.set("pending_reviews", newPending);
    toast("Review submitted! 🎉", "Thank you for your feedback.");
  };

  const Stars = ({ criterion }) => (
    <div style={{ display:"flex", gap:2 }}>
      {[1,2,3,4,5].map(v => (
        <span key={v} onClick={() => setRatings(prev => ({ ...prev, [criterion]: v }))}
          style={{ cursor:"pointer", fontSize:"1.2rem", color: (ratings[criterion] || 0) >= v ? T.accent : "rgba(255,255,255,0.2)",
            transition:"color 0.15s" }}>★</span>
      ))}
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", paddingTop:64 }}>
      <div style={{ maxWidth:820, margin:"0 auto", padding:"48px 24px 80px" }}>
        <div style={{ marginBottom:40 }}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, marginBottom:8 }}>
            Peer <span style={{ background:"linear-gradient(135deg,#7c5cfc,#5b8af5)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Reviews</span>
          </h1>
          <p style={{ color:T.muted }}>Calibrated reviews that build trust across the platform</p>
        </div>

        <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ color:T.accent }}>🕐</span> Pending Reviews
        </h2>
        {pending.length === 0 ? (
          <p style={{ color:T.muted, marginBottom:40 }}>No pending reviews. Join a team to start reviewing!</p>
        ) : (
          <div style={{ marginBottom:40 }}>
            {pending.map(r => {
              const key = `${r.user_id}-${r.team_id}`;
              const isOpen = active === key;
              return (
                <div key={key} style={{ marginBottom:12 }}>
                  <Card style={{ padding:20, display:"flex", justifyContent:"space-between", alignItems:"center",
                    cursor:"pointer" }} onClick={() => { setActive(isOpen ? null : key); setRatings({}); }}>
                    <div>
                      <h3 style={{ marginBottom:4 }}>{r.name}</h3>
                      <p style={{ fontSize:"0.83rem", color:T.muted }}>{r.team_name} — {r.project}</p>
                    </div>
                    <Btn size="sm" onClick={e => { e.stopPropagation(); setActive(isOpen ? null : key); setRatings({}); }}>
                      {isOpen ? "Close" : "Review"}
                    </Btn>
                  </Card>
                  {isOpen && (
                    <Card style={{ padding:24, marginTop:8, border:`1px solid rgba(124,92,252,0.3)` }}>
                      <p style={{ fontSize:"0.88rem", color:T.muted, marginBottom:20 }}>
                        Rate <strong style={{ color:T.text }}>{r.name}</strong> on each criterion (1–5 stars)
                      </p>
                      {CRITERIA.map(c => (
                        <div key={c.key} style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
                          padding:"10px 0", borderBottom:`1px solid ${T.border}` }}>
                          <span style={{ fontSize:"0.9rem", fontWeight:500 }}>{c.label}</span>
                          <Stars criterion={c.key} />
                        </div>
                      ))}
                      <Btn onClick={() => submitReview(r)} style={{ width:"100%", justifyContent:"center", marginTop:20 }}>
                        Submit Review
                      </Btn>
                    </Card>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <h2 style={{ fontFamily:"'Syne',sans-serif", marginBottom:20, display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ color:T.success }}>✅</span> Completed Reviews
        </h2>
        {completed.length === 0 ? (
          <p style={{ color:T.muted }}>No reviews submitted yet.</p>
        ) : completed.map(r => {
          const avg = ((r.technical_contribution+r.communication+r.problem_solving+r.reliability+r.code_quality)/5).toFixed(1);
          return (
            <Card key={r.id} style={{ padding:20, marginBottom:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <h3 style={{ marginBottom:4 }}>{r.reviewee_name || "Teammate"}</h3>
                <p style={{ fontSize:"0.82rem", color:T.muted }}>{r.team_name} · {fmtDate(r.submitted_at)}</p>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                <span style={{ color:T.accent, fontSize:"1.2rem" }}>★</span>
                <span style={{ fontFamily:"'Syne',sans-serif", fontSize:"1.6rem", fontWeight:800 }}>{avg}</span>
              </div>
            </Card>
          );
        })}
      </div>
      <ToastContainer />
    </div>
  );
}

// ─── 404 Page ──────────────────────────────────────────────────
function NotFoundPage() {
  return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center", padding:24 }}>
      <div>
        <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:"6rem", lineHeight:1,
          background:"linear-gradient(135deg,#7c5cfc,#5b8af5)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
          404
        </div>
        <h2 style={{ margin:"16px 0 8px" }}>Page not found</h2>
        <p style={{ color:T.muted, marginBottom:32 }}>Oops! This route doesn't exist.</p>
        <Link to="/"><Btn>Return to Home</Btn></Link>
      </div>
    </div>
  );
}

// ─── Protected Route ───────────────────────────────────────────
function Protected({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

// ─── App Root ──────────────────────────────────────────────────
export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
          * { box-sizing:border-box; margin:0; padding:0; }
          body { background:#0a0a0f; color:#f0eeff; font-family:'DM Sans',sans-serif;
                 font-size:15px; line-height:1.65; min-height:100vh;
                 background-image:radial-gradient(ellipse at 20% 50%,rgba(124,92,252,0.12),transparent 60%),
                                  radial-gradient(ellipse at 80% 20%,rgba(91,138,245,0.10),transparent 50%);
                 background-attachment:fixed; -webkit-font-smoothing:antialiased; }
          a { color:inherit; text-decoration:none; }
          button { font-family:inherit; }
          input, textarea { font-family:inherit; }
          @keyframes spin { to { transform:rotate(360deg); } }
          @keyframes slideIn { from { transform:translateX(100%);opacity:0; } to { transform:translateX(0);opacity:1; } }
          ::-webkit-scrollbar { width:5px; }
          ::-webkit-scrollbar-thumb { background:rgba(255,255,255,0.1); border-radius:99px; }
        `}</style>
        <Navbar />
        <Routes>
          <Route path="/"          element={<IndexPage />} />
          <Route path="/login"     element={<LoginPage />} />
          <Route path="/signup"    element={<SignupPage />} />
          <Route path="/dashboard" element={<Protected><DashboardPage /></Protected>} />
          <Route path="/messages"  element={<Protected><MessagesPage /></Protected>} />
          <Route path="/profile"   element={<Protected><ProfilePage /></Protected>} />
          <Route path="/reviews"   element={<Protected><ReviewsPage /></Protected>} />
          <Route path="*"          element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
