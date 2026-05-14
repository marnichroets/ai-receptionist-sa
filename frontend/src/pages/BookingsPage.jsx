import PageHeader from "../components/PageHeader.jsx";

export default function BookingsPage({ bookings, setBookings }) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const booking = {
      id: bookings.length + 1,
      status: "new",
      ...Object.fromEntries(formData.entries())
    };
    setBookings([booking, ...bookings]);
    event.currentTarget.reset();
  }

  return (
    <section>
      <PageHeader
        eyebrow="Bookings"
        title="Customer booking requests"
        description="A simple view of the details the receptionist should collect."
      />
      <div className="split-layout">
        <form className="form-panel" onSubmit={handleSubmit}>
          <label>
            Customer name
            <input name="customer_name" required />
          </label>
          <label>
            Service needed
            <input name="service_needed" required />
          </label>
          <label>
            Preferred date
            <input name="preferred_date" type="date" required />
          </label>
          <label>
            Preferred time
            <input name="preferred_time" type="time" required />
          </label>
          <label>
            Location
            <input name="location" required />
          </label>
          <button className="primary-button" type="submit">Add Booking</button>
        </form>
        <div className="booking-list">
          {bookings.map((booking) => (
            <article className="booking-card" key={booking.id}>
              <div>
                <strong>{booking.customer_name}</strong>
                <span>{booking.service_needed}</span>
              </div>
              <p>{booking.preferred_date} at {booking.preferred_time}</p>
              <p>{booking.location}</p>
              <small>{booking.status}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

