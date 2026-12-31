import { useState } from 'react';

const fields = [['your-name', 'text', 'Your full name'], ['email', 'email', 'E-mail address'], ['phone', 'tel', 'Phone number'], ['your-subject', 'text', 'Subject']];

const TO = 'santanugiri799@gmail.com';
// Paste your key from https://app.web3forms.com. It is safe to keep in front-end code.
const ACCESS_KEY = '21ac9696-b3a7-4b55-a786-fc864b0bdebd';

export default function ContactForm() {
  const [notice, setNotice] = useState('');
  const [sending, setSending] = useState(false);

  // Sends the form through Web3Forms, which emails it to your verified address. No email app opens.
  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setNotice('Sending your message…');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `New gym enquiry: ${data.get('your-subject')}`,
          from_name: 'IMPACT FITNESS website',
          Name: data.get('your-name'),
          email: data.get('email'), // Reply goes to the visitor
          Phone: data.get('phone'),
          Topic: data.get('your-subject'),
          Message: data.get('message'),
          botcheck: data.has('botcheck'), // spam trap, stays false for real visitors
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Sending failed');
      }
      form.reset();
      setNotice('Thank you! Your message has been sent.');
    } catch (error) {
      console.error('Contact form error:', error);
      setNotice(`Your message wasn’t sent. Please try again, or email us at ${TO}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact-container contact-enquiry">
      <div>
        <h2 className="contact-heading">Feel free to ask us anything</h2>
        <p>Have a question about training or joining IMPACT FITNESS? Send us a note, or call us on +91 99048 24301.</p>
      </div>
      <form className="contact-form" onSubmit={submit}>
        {fields.map(([name, type, label]) => <input key={name} name={name} type={type} placeholder={label} aria-label={label} pattern={type === 'tel' ? '[0-9+ ]{10,15}' : undefined} title={type === 'tel' ? 'Enter 10 to 15 characters: digits, spaces or +' : undefined} required />)}
        <textarea name="message" rows="5" placeholder="Your message" aria-label="Message" required />
        <input type="checkbox" name="botcheck" tabIndex="-1" aria-hidden="true" style={{ display: 'none' }} />
        <button type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Get started today'} <i className="far fa-plus" aria-hidden="true" />
        </button>
        <p role="status">{notice}</p>
      </form>
    </section>
  );
}