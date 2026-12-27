import PageBanner from '../components/common/PageBanner';
import ContactInfo from '../components/contact/ContactInfo';
import ContactVisit from '../components/contact/ContactVisit';
import ContactForm from '../components/contact/ContactForm';

export default function Contact() {
  return (
    <div className="contact-page">
      <PageBanner title="Contact Us" />
      <ContactInfo />
      <ContactVisit />
      <ContactForm />
    </div>
  );
}
