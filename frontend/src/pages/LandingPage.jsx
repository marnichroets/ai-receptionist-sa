import { CalendarCheck, MessageSquareText, PhoneCall } from "lucide-react";

export default function LandingPage({ onNavigate }) {
  return (
    <section className="landing">
      <div className="hero-copy">
        <span className="eyebrow">For South African service businesses</span>
        <h1>Never miss another customer.</h1>
        <p>
          AI Receptionist SA helps plumbers, electricians, repair teams, and local operators
          answer common questions and collect booking requests while they are on the job.
        </p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => onNavigate("signup")} type="button">
            Start MVP Signup
          </button>
          <button className="secondary-button" onClick={() => onNavigate("chat")} type="button">
            Try Chat Demo
          </button>
        </div>
      </div>
      <div className="feature-grid">
        <article>
          <PhoneCall size={24} />
          <h2>Capture missed enquiries</h2>
          <p>Give customers a quick way to ask for help when staff are busy.</p>
        </article>
        <article>
          <CalendarCheck size={24} />
          <h2>Collect booking details</h2>
          <p>Gather service, area, preferred date, and contact details in one flow.</p>
        </article>
        <article>
          <MessageSquareText size={24} />
          <h2>Answer basic questions</h2>
          <p>Use business profile details to handle FAQs before handing over.</p>
        </article>
      </div>
    </section>
  );
}

