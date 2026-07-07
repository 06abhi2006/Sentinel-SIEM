# Sentinel SIEM

An enterprise-grade **Security Information and Event Management (SIEM)** platform built with React 19, TypeScript, and Vite. Designed to replicate the look, feel, and functionality of commercial SOC tools like IBM QRadar, Microsoft Sentinel, and Splunk Enterprise Security.

---

## ✨ Features

- **Live Dashboard** — KPI cards, attack timeline, SOC health gauge
- **MITRE ATT&CK Matrix** — Interactive coverage visualization
- **Alerts Table** — Sortable, filterable, paginated with severity badges
- **Live Log Feed** — Real-time event stream with pause/resume
- **Top Source IPs** — Animated threat origin bars
- **Collapsible Sidebar** — 18 navigation items with badges
- **Live Clocks** — UTC and Local time in navbar
- **Dark Mode** — Designed for long analyst working sessions

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Charts | Recharts |
| Animations | Framer Motion |
| Icons | Lucide React |
| Data Fetching | TanStack Query (ready for APIs) |
| Forms | React Hook Form |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Card, Button, SeverityBadge, StatusBadge
│   ├── layout/          # Sidebar, Navbar
│   └── dashboard/       # KPISection, AttackTimeline, MITREMatrix, AlertsTable, LiveLogFeed...
├── layouts/             # MainLayout (Sidebar + Navbar + Outlet)
├── pages/               # DashboardPage
├── mock/                # kpis.ts, alerts.ts, logs.ts, mitre.ts, dashboard.ts
├── hooks/               # useClocks, useLiveFeed
├── types/               # TypeScript interfaces
└── utils/               # formatters, class utilities
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#090E17` |
| Surface | `#131B2B` |
| Primary | `#3B82F6` |
| Accent | `#00E5FF` |
| Success | `#10B981` |
| Warning | `#F59E0B` |
| Critical | `#EF4444` |

Design reference from **Kombai AI** — Tactical Deep Blue variant.

---

## 📄 License

MIT
