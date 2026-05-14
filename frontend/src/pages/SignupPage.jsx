import PageHeader from "../components/PageHeader.jsx";

export default function SignupPage({ onNavigate }) {
  return (
    <section>
      <PageHeader
        eyebrow="Signup"
        title="Create your AI receptionist account"
        description="This MVP keeps signup simple and moves straight into business setup."
      />
      <form className="form-panel" onSubmit={(event) => {
        event.preventDefault();
        onNavigate("setup");
      }}>
        <label>
          Owner name
          <input name="ownerName" placeholder="e.g. Mpho Dlamini" required />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="owner@example.co.za" required />
        </label>
        <label>
          Password
          <input name="password" type="password" placeholder="Create a password" required />
        </label>
        <button className="primary-button" type="submit">Continue to Setup</button>
      </form>
    </section>
  );
}

