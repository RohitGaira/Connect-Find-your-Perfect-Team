<p align="center">
  <img src="https://img.shields.io/badge/ConnecT-Platform-7c5cfc?style=for-the-badge&logoColor=white" alt="ConnecT Badge"/>
  <img src="https://img.shields.io/badge/Status-In%20Development-f5a623?style=for-the-badge" alt="Status"/>
  <img src="https://img.shields.io/badge/License-MIT-22d3a0?style=for-the-badge" alt="License"/>
</p>

<h1 align="center">🔗 ConnecT</h1>
<p align="center">
  <strong>Find your perfect team. Build together. Grow together.</strong><br/>
  A modern team-matching platform designed for university students to discover collaborators, form project teams, and build trust through calibrated peer reviews.
</p>

---

## ✨ Features

### 🏠 Landing Page
- Stunning dark-mode glassmorphism design with animated gradient mesh background
- 3D tilt effect on feature cards with ambient mouse glow
- Floating background orbs and staggered scroll animations
- Responsive hero section with live platform statistics

### 🔐 Authentication
- User signup & login with form validation
- Password visibility toggle
- Session management via localStorage
- Automatic redirect to onboarding for new users

### 📋 Onboarding Flow
- **3-step guided profile setup** required before accessing the platform
  - **Step 1:** Academic details (Course, Branch, Specialization)
  - **Step 2:** Skills (tag-based input) & primary interest selection
  - **Step 3:** Project showcase with name and URL
- Progress indicator with animated step dots

### 🔍 Discover Teams (Dashboard)
- Browse available teams with skill-based filtering
- Search by team name, project, or skills
- Filter by category (All / Hackathons / PBL)
- "Request to Join" with duplicate request prevention
- Trust score display per team

### 💬 Messaging
- Conversation sidebar with search functionality
- Group and direct message support
- Message bubbles with sender avatars and timestamps
- Auto-growing textarea input
- Mobile-responsive layout with sidebar toggle

### 👤 Profile
- Comprehensive profile card with avatar, bio, and education info
- Skills & trust level visualization with animated progress bars
- Primary interests and project showcase sections
- **GitHub verification** — mock OAuth flow that boosts trust score
- Editable profile modal with real-time UI updates
- Peer review history display with calibration scores

### ⭐ Peer Reviews
- Calibrated 1–10 slider-based review system across 5 criteria:
  - Technical Contribution
  - Communication & Collaboration
  - Problem Solving
  - Reliability & Deadlines
  - Code Quality
- Optional written feedback
- Collapsible review forms
- Completed review history with average score display

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Structure** | HTML5 (Semantic) |
| **Styling** | Vanilla CSS (Dark-first, Glassmorphism, CSS Variables) |
| **Logic** | Vanilla JavaScript (ES6+) |
| **Fonts** | [Syne](https://fonts.google.com/specimen/Syne) + [DM Sans](https://fonts.google.com/specimen/DM+Sans) (Google Fonts) |
| **Data** | localStorage (Mock DB layer) |
| **Icons** | Inline SVG (Lucide-style) |

> **No frameworks. No build tools. No dependencies.** — Pure HTML/CSS/JS for maximum simplicity and portability.

---

## 📁 Project Structure

```
connectT/
├── index.html              # Root entry point
├── css/
│   └── styles.css          # Global design system (tokens, components, layouts)
├── js/
│   └── utils.js            # Shared utilities (Navbar, Footer, Toast, DB, Icons, Auth)
├── pages/
│   ├── index.html          # Landing page (hero, features, how-it-works)
│   ├── login.html          # Sign in page
│   ├── signup.html         # Sign up page
│   ├── onboarding.html     # 3-step profile completion
│   ├── dashboard.html      # Discover teams
│   ├── messages.html       # Chat interface
│   ├── profile.html        # User profile with skills & reviews
│   ├── reviews.html        # Peer review system
│   └── 404.html            # Not found page
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari)
- That's it! No Node.js, no npm, no build step needed.

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/connectT.git
   cd connectT
   ```

2. **Open in browser**
   ```bash
   # Option 1: Simply open the file
   open pages/index.html        # macOS
   start pages/index.html       # Windows

   # Option 2: Use a local server (recommended for best experience)
   npx serve .
   # or
   python -m http.server 8000
   ```

3. **Explore the app**
   - Visit the landing page → Sign up → Complete onboarding → Discover teams!

> **💡 Tip:** The app auto-seeds mock data (teams, conversations, pending reviews) on first load. To reset all data, open the browser console and run `localStorage.clear()` then refresh.

---

## 🎨 Design System

ConnecT uses a carefully crafted **dark-first design system** with:

- **Color Palette:** Deep black base (`#0a0a0f`) with vibrant purple primary (`#7c5cfc`), golden accent (`#f5a623`), and teal success (`#22d3a0`)
- **Glass Morphism:** Semi-transparent cards with backdrop blur
- **Gradient Mesh:** Multi-layer radial gradient background
- **Typography:** Syne (display/headings) + DM Sans (body)
- **Motion:** Smooth `fadeUp` animations with staggered delays
- **Border Radius:** Rounded corners throughout (`8px` to `28px` scale)

---

## 📸 Screenshots

> Screenshots coming soon — or run the app locally to see it in action!

---

## 🗺️ Roadmap

- [x] Landing page with animations
- [x] Authentication (Login / Signup)
- [x] Onboarding flow (3-step profile setup)
- [x] Team discovery dashboard with search & filters
- [x] Messaging interface (group + direct)
- [x] User profile with GitHub verification
- [x] Peer review system with calibrated ratings
- [ ] 🔜 Real-time messaging (WebSocket / Firebase)
- [ ] 🔜 Online presence indicators
- [ ] 🔜 Push notifications
- [ ] 🔜 Backend API integration
- [ ] 🔜 Team creation flow
- [ ] 🔜 Advanced skill matching algorithm

---

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Built with ❤️ for university students<br/>
  <strong>ConnecT</strong> — Where teams are born.
</p>
