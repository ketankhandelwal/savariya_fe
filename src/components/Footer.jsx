import { useState } from 'react';
import { useLang } from '../contexts/LangContext';
import './Footer.css';

export default function Footer() {
  const { t, lang } = useLang();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(lang === 'en' ? 'Subscribed!' : 'सदस्यता सफल!');
    setEmail('');
  };

  return (
    <footer className="footer">
      {/* ── Big tagline with watermark ── */}
      <div className="footer-hero">
        <div className="footer-bg-text" aria-hidden>
          <span>SS</span><span>SS</span>
        </div>
        <div className="footer-tagline">
          <span className="tagline-stay">{lang === 'en' ? 'stay' : 'ठहरें'}</span>
          <span className="tagline-with">
            {lang === 'en' ? 'with us' : 'हमारे साथ'}
            <span className="heart-icon">♥</span>
          </span>
        </div>
      </div>

      {/* ── Newsletter row ── */}
      <div className="footer-newsletter-row">
        <div className="newsletter-left">
          <p className="newsletter-title">
            {lang === 'en'
              ? "Stay in the loop for offers & updates"
              : 'ऑफर और अपडेट के लिए जुड़े रहें'}
          </p>
          <p className="newsletter-sub">
            {lang === 'en'
              ? 'Get the latest deals straight to your inbox'
              : 'सीधे अपने इनबॉक्स में नवीनतम सौदे पाएं'}
          </p>
        </div>
        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder={lang === 'en' ? 'Email *' : 'ईमेल *'}
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button type="submit">
            {lang === 'en' ? 'Subscribe' : 'सदस्यता लें'}
          </button>
        </form>
      </div>

      {/* ── Main footer grid ── */}
      <div className="footer-grid">
        {/* Download App */}
        <div className="footer-app">
          <h4>{lang === 'en' ? 'Download Savariya App' : 'सावरिया ऐप डाउनलोड करें'}</h4>
          <ul className="footer-app-perks">
            <li>
              <span className="perk-dot">●</span>
              {lang === 'en'
                ? 'Get a seamless booking experience'
                : 'सहज बुकिंग अनुभव पाएं'}
            </li>
            <li>
              <span className="perk-dot">●</span>
              {lang === 'en'
                ? 'Explore things to do in Pratapgarh'
                : 'प्रतापगढ़ में करने योग्य चीज़ें खोजें'}
            </li>
            <li>
              <span className="perk-dot">●</span>
              {lang === 'en'
                ? 'Get exclusive offers & updates'
                : 'विशेष ऑफर और अपडेट पाएं'}
            </li>
          </ul>
          <div className="app-badges">
            <div className="qr-placeholder" aria-label="QR code">
              <div className="qr-grid">
                {Array.from({ length: 49 }).map((_, i) => (
                  <span key={i} style={{ background: Math.random() > 0.5 ? '#fff' : 'transparent' }} />
                ))}
              </div>
            </div>
            <div className="store-badges">
              <a href="#" className="store-badge">
                <span className="store-sub">Get it on</span>
                <span className="store-name">Google Play</span>
              </a>
              <a href="#" className="store-badge">
                <span className="store-sub">Download on the</span>
                <span className="store-name">App Store</span>
              </a>
            </div>
          </div>
        </div>

        {/* Property */}
        <div className="footer-col">
          <h4>{lang === 'en' ? 'Savariya' : 'सावरिया'}</h4>
          <a href="#hero">{lang === 'en' ? 'Overview' : 'परिचय'}</a>
          <a href="#select-room">{lang === 'en' ? 'Rooms' : 'कमरे'}</a>
          <a href="#amenities">{lang === 'en' ? 'Amenities' : 'सुविधाएं'}</a>
          <a href="#location">{lang === 'en' ? 'Location' : 'स्थान'}</a>
          <a href="#cancellation">{lang === 'en' ? 'Policies' : 'नीतियां'}</a>
        </div>

        {/* Connect */}
        <div className="footer-col">
          <h4>{lang === 'en' ? 'Connect' : 'जुड़ें'}</h4>
          <a href="tel:+917985850839">{lang === 'en' ? 'Call Us' : 'कॉल करें'}</a>
          <a href="https://wa.me/917985850839" target="_blank" rel="noopener noreferrer">WhatsApp</a>
          <a href="mailto:info@savariyalodge.com">Email</a>
          <a href="#contact">{lang === 'en' ? 'Help & Support' : 'सहायता'}</a>
        </div>

        {/* Legal */}
        <div className="footer-col">
          <h4>{lang === 'en' ? 'Legal' : 'कानूनी'}</h4>
          <a href="#cancellation">{lang === 'en' ? 'Cancellation' : 'रद्दीकरण'}</a>
          <a href="#cancellation">{lang === 'en' ? 'Privacy Policy' : 'गोपनीयता नीति'}</a>
          <a href="#cancellation">{lang === 'en' ? 'Terms of Use' : 'उपयोग की शर्तें'}</a>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <span>
          {lang === 'en'
            ? `© ${new Date().getFullYear()} Shree Savariya Seth Lodge. All Rights Reserved.`
            : `© ${new Date().getFullYear()} श्री सावरिया सेठ लॉज. सर्वाधिकार सुरक्षित.`}
        </span>
        <div className="footer-bottom-links">
          <a href="#cancellation">{lang === 'en' ? 'Privacy' : 'गोपनीयता'}</a>
          <a href="#cancellation">{lang === 'en' ? 'Cookies' : 'कुकीज़'}</a>
          <a href="#cancellation">{lang === 'en' ? 'Terms' : 'शर्तें'}</a>
        </div>
      </div>
    </footer>
  );
}
