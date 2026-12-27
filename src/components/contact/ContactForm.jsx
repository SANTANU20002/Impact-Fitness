import { useState } from 'react';

const fields = [['your-name', 'text', 'Your full name'], ['your-email', 'email', 'E-mail address'], ['your-subject', 'text', 'Subject']];

export default function ContactForm() {
  const [notice, setNotice] = useState('');
  // No backend yet: the original used WordPress Contact Form 7. Send the FormData to your endpoint here.
  const submit = (event) => {
    event.preventDefault();
    setNotice('Your message was not sent: online messaging isn’t connected yet. Please call visit us.');
  };
  return (
    <section className="contact-container contact-enquiry">
      <div>
        <h2 className="contact-heading">Feel free to ask us anything</h2>
        <p>Have a question about training or joining IMPACT FITNESS? Send us a note, or call us on +91 99048 24301.</p>
      </div>
      <form className="contact-form" onSubmit={submit}>
        {fields.map(([name, type, label]) => <input key={name} name={name} type={type} placeholder={label} aria-label={label} required />)}
        <textarea name="message" rows="5" aria-label="Message" />
        <button type="submit">Get started today <i className="far fa-plus" aria-hidden="true" /></button>
        <p role="status">{notice}</p>
      </form>
    </section>
  );
}
