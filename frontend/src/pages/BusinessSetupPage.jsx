import PageHeader from "../components/PageHeader.jsx";

const initialProfile = {
  business_name: "",
  owner_name: "",
  email: "",
  phone: "",
  trade: "",
  city: "",
  service_area: "",
  opening_hours: "",
  notes: ""
};

export default function BusinessSetupPage({ profile, onSave, onNavigate }) {
  const values = profile || initialProfile;

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSave(Object.fromEntries(formData.entries()));
    onNavigate("dashboard");
  }

  return (
    <section>
      <PageHeader
        eyebrow="Business setup"
        title="Tell the receptionist what your business does"
        description="These details become the first source of truth for replies and booking requests."
      />
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Business name
          <input name="business_name" defaultValue={values.business_name} required />
        </label>
        <label>
          Owner name
          <input name="owner_name" defaultValue={values.owner_name} required />
        </label>
        <label>
          Email
          <input name="email" type="email" defaultValue={values.email} required />
        </label>
        <label>
          Phone
          <input name="phone" defaultValue={values.phone} placeholder="+27 82 123 4567" required />
        </label>
        <label>
          Trade
          <input name="trade" defaultValue={values.trade} placeholder="Plumber, electrician, locksmith" required />
        </label>
        <label>
          City
          <input name="city" defaultValue={values.city} placeholder="Cape Town" required />
        </label>
        <label>
          Service area
          <input name="service_area" defaultValue={values.service_area} placeholder="Northern suburbs" required />
        </label>
        <label>
          Opening hours
          <input name="opening_hours" defaultValue={values.opening_hours} placeholder="Mon-Fri, 08:00-17:00" required />
        </label>
        <label className="full-width">
          Notes for the assistant
          <textarea name="notes" defaultValue={values.notes} placeholder="Emergency callouts, pricing rules, services you do not offer" />
        </label>
        <button className="primary-button" type="submit">Save Business Profile</button>
      </form>
    </section>
  );
}

