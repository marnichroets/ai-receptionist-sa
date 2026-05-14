import { CalendarDays, LayoutDashboard, MessageCircle, Settings, UserPlus } from "lucide-react";
import { useState } from "react";

import BookingsPage from "./pages/BookingsPage.jsx";
import BusinessSetupPage from "./pages/BusinessSetupPage.jsx";
import ChatDemoPage from "./pages/ChatDemoPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";

const navItems = [
  { id: "home", label: "Home", icon: LayoutDashboard },
  { id: "signup", label: "Signup", icon: UserPlus },
  { id: "setup", label: "Setup", icon: Settings },
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "bookings", label: "Bookings", icon: CalendarDays },
  { id: "chat", label: "Chat Demo", icon: MessageCircle }
];

export default function App() {
  const [page, setPage] = useState("home");
  const [profile, setProfile] = useState(null);
  const [bookings, setBookings] = useState([
    {
      id: 1,
      customer_name: "Thabo Mokoena",
      service_needed: "Geyser leak inspection",
      preferred_date: "2026-05-18",
      preferred_time: "09:00",
      location: "Randburg",
      status: "new"
    }
  ]);

  const CurrentPage = {
    home: <LandingPage onNavigate={setPage} />,
    signup: <SignupPage onNavigate={setPage} />,
    setup: <BusinessSetupPage profile={profile} onSave={setProfile} onNavigate={setPage} />,
    dashboard: <DashboardPage profile={profile} bookings={bookings} onNavigate={setPage} />,
    bookings: <BookingsPage bookings={bookings} setBookings={setBookings} />,
    chat: <ChatDemoPage />
  }[page];

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <div className="brand">
          <span className="brand-mark">AI</span>
          <div>
            <strong>Receptionist SA</strong>
            <small>Never miss another customer.</small>
          </div>
        </div>
        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={page === item.id ? "nav-button active" : "nav-button"}
                onClick={() => setPage(item.id)}
                type="button"
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
      <main className="main-content">{CurrentPage}</main>
    </div>
  );
}

