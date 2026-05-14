import { CalendarDays, MessageCircle, Settings } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";

export default function DashboardPage({ profile, bookings, onNavigate }) {
  return (
    <section>
      <PageHeader
        eyebrow="Dashboard"
        title={profile?.business_name || "AI Receptionist overview"}
        description="Track the core pieces of the MVP from one place."
      />
      <div className="metrics-grid">
        <article>
          <CalendarDays size={22} />
          <strong>{bookings.length}</strong>
          <span>Booking requests</span>
        </article>
        <article>
          <MessageCircle size={22} />
          <strong>1</strong>
          <span>Chat demo active</span>
        </article>
        <article>
          <Settings size={22} />
          <strong>{profile ? "Ready" : "Missing"}</strong>
          <span>Business profile</span>
        </article>
      </div>
      <div className="action-row">
        <button className="secondary-button" onClick={() => onNavigate("setup")} type="button">Edit Setup</button>
        <button className="primary-button" onClick={() => onNavigate("bookings")} type="button">View Bookings</button>
      </div>
    </section>
  );
}

