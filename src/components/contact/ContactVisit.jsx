const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function ContactVisit() {
  return (
    <section className="contact-container contact-visit">
      <iframe
        className="contact-map"
        title="Impact Fitness location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3687.1160079661913!2d70.04777087552793!3d22.462274479570752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39574190d88922b5%3A0x60b360f74543bbc4!2sIMPACT%20FITNESS!5e0!3m2!1sen!2sin!4v1798659850942!5m2!1sen!2sin"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <dl className="contact-hours">
        {days.map((day) => (
          <div key={day}><dt>{day}</dt><dd>{day === 'Sunday' ? 'Closed' : '6am – 10pm'}</dd></div>
        ))}
      </dl>
    </section>
  );
}