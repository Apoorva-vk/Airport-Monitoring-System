# ✈️ AeroVision — Smart Airport Management System

A full-stack airport monitoring system built with **React.js + Bulma CSS** (frontend) and **Flask + SQLite** (backend).

---

## 📁 Project Structure

```
airport-monitoring/
├── frontend/          # React.js application
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Sidebar.js
│       │   └── TopBar.js
│       ├── pages/
│       │   ├── LandingPage.js
│       │   ├── LoginPage.js
│       │   ├── RegisterPage.js
│       │   ├── Dashboard.js
│       │   ├── FlightMonitoring.js
│       │   ├── PassengerMonitoring.js
│       │   ├── BaggageTracking.js
│       │   ├── SecurityMonitoring.js
│       │   └── AlertsPage.js
│       ├── styles/
│       │   └── global.css
│       ├── App.js
│       └── index.js
├── backend/
│   ├── app.py
│   └── requirements.txt
└── README.md
```

---

## 🚀 Setup & Run

### Prerequisites
- **Node.js** v16+ and npm
- **Python** 3.8+

---

### Backend Setup

```bash
cd backend

# Create virtual environment (recommended)
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

Backend runs at: **http://localhost:5000**

---

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start React development server
npm start
```

Frontend runs at: **http://localhost:3000**

---

## 🔐 Demo Login

| Email | Password | Role |
|-------|----------|------|
| admin@airport.com | admin123 | Administrator |

---

## 🖥️ Pages & Features

| Page | Route | Description |
|------|-------|-------------|
| Landing Page | `/` | Animated hero with flying planes, feature showcase |
| Login | `/login` | Secure login with dark futuristic UI |
| Register | `/register` | User registration with role selection |
| Dashboard | `/dashboard` | Live KPIs, flight board, alerts overview, charts |
| Flight Monitoring | `/flights` | Full flight CRUD, AI delay prediction, status filters |
| Passenger AI | `/passengers` | Risk assessment, AI scan panel, passenger profiling |
| Baggage Tracking | `/baggage` | Pipeline simulation, stage advancement, journey tracker |
| Security Monitor | `/security` | Radar, checkpoint map, incident management |
| Alerts | `/alerts` | Alert center with severity levels, mark read/all-read |

---

## 🎨 Design System

- **Color Palette:** Deep navy (#060b18), Electric blue (#00d4ff), Cyan (#00f5d4), Gold (#ffd700)
- **Typography:** Orbitron (headings), Rajdhani (UI), Inter (body)
- **CSS Framework:** Bulma v0.9.4 + custom CSS variables
- **Animations:** Flying planes, star field, radar sweep, pulse effects, fade-up transitions
- **Charts:** Recharts (AreaChart, PieChart)

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/login` | User authentication |
| POST | `/api/register` | User registration |
| GET | `/api/flights` | List all flights |
| POST | `/api/flights` | Add new flight |
| PUT | `/api/flights/:id` | Update flight |
| DELETE | `/api/flights/:id` | Delete flight |
| GET | `/api/passengers` | List all passengers |
| POST | `/api/passengers` | Add passenger |
| GET | `/api/baggage` | List all baggage |
| POST | `/api/baggage/:id/advance` | Advance baggage stage |
| GET | `/api/alerts` | List all alerts |
| POST | `/api/alerts/:id/read` | Mark alert as read |
| POST | `/api/alerts/mark-all-read` | Mark all alerts read |
| GET | `/api/security` | List security events |
| POST | `/api/security/:id/resolve` | Resolve security event |
| GET | `/api/stats` | Dashboard statistics |

---

## 📦 Tech Stack

### Frontend
- React.js 18 (with React Router v6)
- Bulma CSS v0.9.4
- Recharts (data visualization)
- Axios (HTTP client)
- Custom CSS animations

### Backend
- Flask (Python web framework)
- Flask-CORS (cross-origin support)
- SQLite (database)
- Python stdlib (json, random, datetime)

---

## ✨ Key Features

- 🛫 **Animated Landing Page** — Star field canvas, flying airplane animations, gradient orbs
- 🔐 **Auth System** — Login/Register with role-based access
- 📊 **Live Dashboard** — Real-time KPI cards, AreaChart traffic, PieChart status
- ✈️ **Flight Management** — Add/delete flights, status filtering, AI prediction tags
- 🧠 **AI Passenger Monitoring** — Risk scoring, scan animation, detailed profile panel
- 🧳 **Baggage Pipeline** — Visual conveyor stages, one-click stage advancement
- 🛡️ **Security Radar** — Animated radar sweep, blip visualization, checkpoint grid
- 🔔 **Alert Center** — Severity badges, mark read, respond workflow
