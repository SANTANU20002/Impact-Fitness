const details = [
  ['Phone no', 'Call Us Anytime', '+91 99048 24301', 'tel:+919904824301'],
  ['E-mail', 'Email Us', 'impact@gmail.com', 'mailto:impact@gmail.com'],
  ['ADDRESS', 'VISIT OUR GYM', 'Jyoti Tower, Near Haria School, Ranjit Nagar, Jamnagar, Gujarat 361006'],
];

export default function ContactInfo() {
  return (
    <section className="contact-container contact-info">
      {details.map(([label, title, text, href]) => (
        <div className="contact-card" key={label}>
          <p className="contact-label">{label}</p>
          <h2>{title}</h2>
          {href ? <a href={href}>{text}</a> : <address>{text}</address>}
        </div>
      ))}
    </section>
  );
}