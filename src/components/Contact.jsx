import { Phone, MessageCircle } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './Contact.css';

export default function Contact() {
  const { t, lang } = useLang();

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <h2 className="section-title">{t('contactTitle')}</h2>
        <div className="contact-actions">
          <a href="tel:+917985850839" className="contact-btn call-btn">
            <Phone size={14} />
            {lang === 'en' ? 'Call Savariya Lodge' : 'सावरिया को कॉल करें'}
          </a>
          <a
            href="https://wa.me/917985850839"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn whatsapp-btn"
          >
            <MessageCircle size={14} />
            {lang === 'en' ? 'WhatsApp Us' : 'व्हाट्सऐप करें'}
          </a>
        </div>
      </div>
    </section>
  );
}
