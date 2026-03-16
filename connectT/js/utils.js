/* ============================================================
   ConnecT — Shared Utilities & Components (Vanilla JS)
   ============================================================ */

// ─── SVG Icons (inline, tree-shakeable) ─────────────────────
const ICONS = {
  users:    `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  search:   `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  star:     `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  code:     `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  palette:  `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>`,
  database: `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`,
  brain:    `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.44-4.14z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.44-4.14z"/></svg>`,
  github:   `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>`,
  shield:   `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  award:    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  edit:     `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  send:     `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  trending: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  clock:    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  check:    `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  mail:     `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  lock:     `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  user:     `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  eye:      `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff:   `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  arrowLeft:`<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  message:  `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  logout:   `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  plus:     `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  mapPin:   `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  folder:   `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  userPlus: `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
  x:        `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
};

// ─── Navbar Component ─────────────────────────────────────────
function renderNavbar(activePage = '') {
  const links = [
    { href: 'index.html',          label: 'Home',           key: 'home' },
    { href: 'dashboard.html',      label: 'Discover Teams', key: 'dashboard' },
    { href: 'create-project.html', label: 'Projects',       key: 'projects' },
    { href: 'events.html',         label: 'Events',         key: 'events' },
    { href: 'users.html',          label: 'People',         key: 'users' },
    { href: 'messages.html',       label: 'Messages',       key: 'messages' },
    { href: 'profile.html',        label: 'Profile',        key: 'profile' },
    { href: 'reviews.html',        label: 'Peer Reviews',   key: 'reviews' },
  ];

  const userString = localStorage.getItem('ct_user');
  const user = userString ? JSON.parse(userString) : null;
  const isLoggedIn = !!user;
  const initials = user ? getInitials(user.name || user.email || 'A') : 'A';

  let userWidgets = '';
  if (isLoggedIn) {
    let msgCount = 0;
    try {
      const msgs = JSON.parse(localStorage.getItem('ct_messages')) || {};
      Object.values(msgs).forEach(arr => { if(arr.length > 0) msgCount++; });
    } catch(e) {}
    
    let revCount = 0;
    try {
      const revs = JSON.parse(localStorage.getItem('ct_pending_reviews')) || [];
      revCount = revs.length;
    } catch(e) {}

    let trustScore = 72;
    try {
      const dbUser = JSON.parse(localStorage.getItem('ct_user')) || {};
      trustScore = dbUser.trust_score || 72;
    } catch(e) {}

    userWidgets = `
      <div style="display:flex; gap:12px; align-items:center; margin-left: 24px;">
        <a href="messages.html" title="Messages" style="position:relative; text-decoration:none; transition:transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
          <div style="width:36px; height:36px; border-radius:10px; background:var(--primary-dim); color:var(--primary); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">💬</div>
          ${msgCount > 0 ? `<span class="badge badge-primary" style="font-size:0.65rem; padding: 2px 5px; position:absolute; top:-6px; right:-6px; border-radius:10px;">${msgCount}</span>` : ''}
        </a>
        <a href="reviews.html" title="Peer Reviews" style="position:relative; text-decoration:none; transition:transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)'" onmouseout="this.style.transform='translateY(0)'">
          <div style="width:36px; height:36px; border-radius:10px; background:rgba(245,166,35,0.15); color:var(--accent); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">⭐</div>
          ${revCount > 0 ? `<span class="badge badge-accent" style="font-size:0.65rem; padding: 2px 5px; position:absolute; top:-6px; right:-6px; border-radius:10px;">${revCount}</span>` : ''}
        </a>
        <a href="profile.html" title="Your Profile" style="position:relative; text-decoration:none; display:flex; align-items:center; gap:8px; padding-right:8px; border-radius:10px; transition:background 0.2s;" onmouseover="this.style.background='var(--bg-card)'" onmouseout="this.style.background='transparent'">
          <div style="width:36px; height:36px; border-radius:10px; background:rgba(34,211,160,0.15); color:var(--success); display:flex; align-items:center; justify-content:center; font-size:1.1rem;">👤</div>
          <span class="badge badge-success" style="font-size:0.75rem; padding:3px 8px;">Trust: ${trustScore}</span>
        </a>
      </div>
    `;
  }

  return `
    <nav class="navbar">
      <div style="display:flex; align-items:center; gap:32px;">
        <div style="display:flex; align-items:center;">
          <a href="index.html" class="navbar-logo">
            <div class="logo-icon">${ICONS.users}</div>
            Connec<span class="text-gradient">T</span>
          </a>
          ${userWidgets}
        </div>
        <div class="navbar-nav" style="display: ${isLoggedIn ? 'flex' : 'none'};">
          ${isLoggedIn ? links.map(l => `
            <a href="${l.href}" class="${activePage === l.key ? 'active' : ''}">${l.label}</a>
          `).join('') : ''}
        </div>
      </div>
      <div class="navbar-actions">
        ${isLoggedIn
          ? `<div style="display:flex; align-items:center; gap:16px;">
               <div class="avatar avatar-sm" style="background:var(--primary);color:#fff;border:none;">${initials}</div>
               <button class="btn btn-ghost btn-sm" style="border:none;padding:6px;color:var(--text-muted);" onclick="logout()" title="Sign Out">${ICONS.logout}</button>
             </div>`
          : `<a href="login.html" class="btn btn-ghost btn-sm">Sign In</a>
             <a href="signup.html" class="btn btn-primary btn-sm">Get Started</a>`
        }
      </div>
    </nav>`;
}

function logout() {
  localStorage.removeItem('ct_user');
  localStorage.removeItem('ct_profile');
  window.location.href = 'login.html';
}

// ─── Footer Component ─────────────────────────────────────────
function renderFooter() {
  return `
    <footer>
      <div class="container">
        <div class="footer-inner">
          <a href="index.html" class="navbar-logo" style="font-size:1rem;">
            <div class="logo-icon" style="width:28px;height:28px;font-size:0.75rem;">${ICONS.users}</div>
            Connec<span class="text-gradient">T</span>
          </a>
          <div class="footer-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Support</a>
          </div>
          <span style="font-size:0.8rem;color:var(--text-muted);">© 2024 ConnecT. Built for students.</span>
        </div>
      </div>
    </footer>`;
}

// ─── Toast Notifications ──────────────────────────────────────
function showToast(title, description = '', type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div>
      <div class="toast-title">${title}</div>
      ${description ? `<div class="toast-desc">${description}</div>` : ''}
    </div>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ─── Avatar Helper ────────────────────────────────────────────
function getInitials(name = '') {
  return name.split(' ').map(n => n[0] || '').join('').toUpperCase().slice(0, 2) || '??';
}

function requireAuth() {
  const user = localStorage.getItem('ct_user');
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  const parsedUser = JSON.parse(user);
  
  // Exclude auth check from infinite looping on onboarding page itself
  const isCurrentlyOnboarding = window.location.pathname.includes('onboarding.html');
  if (!parsedUser.profile_completed && !isCurrentlyOnboarding) {
    window.location.href = 'onboarding.html';
    return null;
  }
  
  return parsedUser;
}

// ─── Mock DB (localStorage) ───────────────────────────────────
const DB = {
  get(key) { try { return JSON.parse(localStorage.getItem('ct_' + key)) || null; } catch { return null; } },
  set(key, val) { localStorage.setItem('ct_' + key, JSON.stringify(val)); },
  push(key, item) {
    const arr = this.get(key) || [];
    arr.push(item);
    this.set(key, arr);
    return arr;
  }
};

// ─── Seed mock data once ──────────────────────────────────────
function seedMockData() {
  if (DB.get('seeded_v2')) return;

  const TEAMS = [
    { id: 't1', name: 'CodeCraft', project: 'AI Study Assistant', max_members: 5, member_count: 3, skills_needed: ['React','Python','ML'], trust_score: 87 },
    { id: 't2', name: 'PixelPioneers', project: 'UI/UX Hackathon 2024', max_members: 4, member_count: 2, skills_needed: ['Figma','UI/UX','React'], trust_score: 92 },
    { id: 't3', name: 'DataWave', project: 'PBL: Real-time Analytics', max_members: 6, member_count: 4, skills_needed: ['Python','MongoDB','Node.js'], trust_score: 78 },
    { id: 't4', name: 'CloudNative', project: 'DevOps PBL Project', max_members: 5, member_count: 1, skills_needed: ['Node.js','PostgreSQL','TypeScript'], trust_score: 65 },
    { id: 't5', name: 'NeuralNet', project: 'Hackathon: ML Challenge', max_members: 4, member_count: 2, skills_needed: ['Python','ML','Brain'], trust_score: 91 },
    { id: 't6', name: 'FullStack Force', project: 'E-Commerce PBL', max_members: 5, member_count: 3, skills_needed: ['React','Node.js','MongoDB'], trust_score: 74 },
  ];

  const CONVERSATIONS = [
    { id: 'c1', name: 'CodeCraft Team', is_group: true },
    { id: 'c2', name: 'Priya Sharma', is_group: false },
    { id: 'c3', name: 'PixelPioneers', is_group: true },
  ];

  const MESSAGES = {
    c1: [
      { id: 'm1', content: 'Hey team! Meeting at 5pm today?', sender_id: 'u2', sender_name: 'Arjun', created_at: new Date(Date.now()-3600000).toISOString() },
      { id: 'm2', content: 'Sure, I\'ll be there! Should we review the ML model?', sender_id: 'u3', sender_name: 'Priya', created_at: new Date(Date.now()-3400000).toISOString() },
      { id: 'm3', content: 'Yeah let\'s do it. Also push your latest commits before.', sender_id: 'u2', sender_name: 'Arjun', created_at: new Date(Date.now()-3000000).toISOString() },
    ],
    c2: [
      { id: 'm4', content: 'Did you finish the database schema?', sender_id: 'u2', sender_name: 'Priya', created_at: new Date(Date.now()-7200000).toISOString() },
      { id: 'm5', content: 'Almost! Should be done tonight.', sender_id: 'self', sender_name: 'You', created_at: new Date(Date.now()-7000000).toISOString() },
    ],
    c3: [
      { id: 'm6', content: 'Wireframes are looking 🔥', sender_id: 'u4', sender_name: 'Riya', created_at: new Date(Date.now()-1800000).toISOString() },
    ],
  };

  const PENDING_REVIEWS = [
    { user_id: 'u2', team_id: 't1', team_name: 'CodeCraft', project: 'AI Study Assistant', name: 'Arjun Mehta' },
    { user_id: 'u3', team_id: 't1', team_name: 'CodeCraft', project: 'AI Study Assistant', name: 'Priya Sharma' },
  ];

  const SKILLS = [
    { id: 's1', name: 'React', level: 82 },
    { id: 's2', name: 'Python', level: 74 },
    { id: 's3', name: 'Node.js', level: 68 },
    { id: 's4', name: 'UI/UX Design', level: 55 },
  ];

  const MOCK_USERS = [
    { id: 'u2', name: 'Arjun Mehta', email: 'arjun@uni.edu', branch: 'CSE', course: 'B.Tech', skills: ['React', 'Node.js', 'MongoDB'], interests: ['Full Stack Development'], trust_score: 85, bio: 'Full-stack dev, hackathon enthusiast' },
    { id: 'u3', name: 'Priya Sharma', email: 'priya@uni.edu', branch: 'CSE', course: 'B.Tech', skills: ['Python', 'ML', 'TensorFlow'], interests: ['Machine Learning / AI'], trust_score: 90, bio: 'ML researcher, loves data' },
    { id: 'u4', name: 'Riya Gupta', email: 'riya@uni.edu', branch: 'CSE', course: 'B.Tech', skills: ['Figma', 'UI/UX', 'React'], interests: ['UI/UX Design'], trust_score: 78, bio: 'UI/UX designer, pixel perfectionist' },
    { id: 'u5', name: 'Karan Singh', email: 'karan@uni.edu', branch: 'IT', course: 'B.Tech', skills: ['Java', 'Spring Boot', 'PostgreSQL'], interests: ['Backend Development'], trust_score: 82, bio: 'Backend engineer, cloud native' },
    { id: 'u6', name: 'Sneha Patel', email: 'sneha@uni.edu', branch: 'ECE', course: 'B.Tech', skills: ['Python', 'IoT', 'Arduino'], interests: ['Cybersecurity'], trust_score: 70, bio: 'IoT hacker, security enthusiast' },
    { id: 'u7', name: 'Rahul Verma', email: 'rahul@uni.edu', branch: 'CSE', course: 'MCA', skills: ['TypeScript', 'React', 'GraphQL'], interests: ['Frontend Development'], trust_score: 88, bio: 'Frontend wizard, TypeScript evangelist' },
    { id: 'u8', name: 'Ananya Das', email: 'ananya@uni.edu', branch: 'CSE', course: 'B.Tech', skills: ['Python', 'Django', 'PostgreSQL'], interests: ['Full Stack Development'], trust_score: 76, bio: 'Django lover, open-source contributor' },
  ];

  const MOCK_PROJECTS = [
    { id: 'p1', title: 'AI Study Buddy', description: 'An AI-powered study assistant that generates flash cards, quizzes, and summaries from lecture notes. Uses NLP to understand content and create personalized study plans.', requiredSkills: ['Python', 'ML', 'React'], preferredInterests: ['Machine Learning / AI'], category: 'ai-ml', maxMembers: 4, status: 'recruiting', creator_id: 'self', members: ['self'], deadline: '2026-04-15', created_at: new Date(Date.now()-86400000*5).toISOString() },
    { id: 'p2', title: 'Campus Marketplace', description: 'A peer-to-peer marketplace for university students to buy, sell, and trade textbooks, electronics, and other items within their campus.', requiredSkills: ['React', 'Node.js', 'MongoDB'], preferredInterests: ['Full Stack Development'], category: 'web-development', maxMembers: 5, status: 'in-progress', creator_id: 'u2', members: ['u2', 'u7'], deadline: '2026-05-01', created_at: new Date(Date.now()-86400000*12).toISOString() },
    { id: 'p3', title: 'IoT Smart Attendance', description: 'Automated attendance system using IoT sensors and facial recognition. Integrates with university ERP systems.', requiredSkills: ['Python', 'IoT', 'Arduino'], preferredInterests: ['Cybersecurity'], category: 'research', maxMembers: 3, status: 'recruiting', creator_id: 'u6', members: ['u6'], deadline: null, created_at: new Date(Date.now()-86400000*3).toISOString() },
  ];

  const MOCK_EVENTS = [
    { id: 'ev1', title: 'Hackathon Prep Workshop', date: new Date().toISOString().split('T')[0] + 'T14:00', description: 'Learn tips and tricks to ace your next hackathon. Bring your laptop!', location: 'Lab 301, CS Block', creator: 'Arjun Mehta', created_at: new Date(Date.now()-86400000*2).toISOString() },
    { id: 'ev2', title: 'ML Paper Reading Group', date: new Date(Date.now()+86400000*2).toISOString().split('T')[0] + 'T16:00', description: 'Discussing the latest transformer architectures paper.', location: 'Library Seminar Hall', creator: 'Priya Sharma', created_at: new Date(Date.now()-86400000).toISOString() },
    { id: 'ev3', title: 'UI/UX Design Sprint', date: new Date(Date.now()+86400000*5).toISOString().split('T')[0] + 'T10:00', description: 'A 4-hour design sprint to prototype a mobile app concept.', location: 'Innovation Hub', creator: 'Riya Gupta', created_at: new Date(Date.now()-86400000*4).toISOString() },
    { id: 'ev4', title: 'Team Standup — CodeCraft', date: new Date().toISOString().split('T')[0] + 'T09:00', description: 'Daily standup for the AI Study Assistant project.', location: 'Online (Google Meet)', creator: 'You', created_at: new Date(Date.now()-86400000).toISOString() },
  ];

  const MOCK_FRIENDS = [
    { user_id: 'u2', status: 'accepted' },
    { user_id: 'u3', status: 'accepted' },
    { user_id: 'u4', status: 'pending_sent' },
  ];

  DB.set('teams', TEAMS);
  DB.set('conversations', CONVERSATIONS);
  DB.set('messages', MESSAGES);
  DB.set('pending_reviews', PENDING_REVIEWS);
  DB.set('completed_reviews', []);
  DB.set('skills', SKILLS);
  DB.set('join_requests', []);
  DB.set('mock_users', MOCK_USERS);
  DB.set('projects', MOCK_PROJECTS);
  DB.set('events', MOCK_EVENTS);
  DB.set('friends', MOCK_FRIENDS);
  DB.set('seeded_v2', true);
}

// ─── Skill Match Utility ──────────────────────────────────────
function computeMatchScore(userSkills, requiredSkills) {
  if (!requiredSkills || requiredSkills.length === 0) return 0;
  const uSkills = (userSkills || []).map(s => (typeof s === 'string' ? s : s.name || '').toLowerCase());
  const rSkills = requiredSkills.map(s => s.toLowerCase());
  const matched = rSkills.filter(s => uSkills.includes(s)).length;
  return Math.round((matched / rSkills.length) * 100);
}

// Auto-seed on every page load
seedMockData();
