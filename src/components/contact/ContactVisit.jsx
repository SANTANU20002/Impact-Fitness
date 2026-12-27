const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function ContactVisit() {
  return (
    <section className="contact-container contact-visit">
      <iframe className="contact-map" title="Map" loading="lazy" src="https://maps.google.com/maps?q=Impact+Fitness+Ranjit+Nagar+Jamnagar&t=m&z=15&output=embed&iwloc=near" />
      <dl className="contact-hours">
        {days.map((day) => (
          <div key={day}><dt>{day}</dt><dd>{day === 'Sunday' ? 'Closed' : '9am – 7am'}</dd></div>
        ))}
      </dl>
    </section>
  );
}
