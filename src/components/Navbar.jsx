import { useState } from 'react';
import { Search, Sun, Moon, Menu, X, Smartphone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLang } from '../contexts/LangContext';
import './Navbar.css';

const PRIMARY_LINKS = {
  en: [
    { icon: '✦',  label: 'Overview',   href: '#hero' },
    { icon: '🛏', label: 'Rooms',      href: '#select-room' },
    { icon: '✨', label: 'Amenities',  href: '#amenities', dropdown: true },
    { icon: '📍', label: 'Location',   href: '#location' },
    { icon: '📋', label: 'Policies',   href: '#cancellation', dropdown: true, badge: 'INFO' },
  ],
  hi: [
    { icon: '✦',  label: 'परिचय',     href: '#hero' },
    { icon: '🛏', label: 'कमरे',      href: '#select-room' },
    { icon: '✨', label: 'सुविधाएं',  href: '#amenities', dropdown: true },
    { icon: '📍', label: 'स्थान',     href: '#location' },
    { icon: '📋', label: 'नीतियां',   href: '#cancellation', dropdown: true, badge: 'INFO' },
  ],
};

const SECONDARY_LINKS = {
  en: [
    { icon: '🤝', label: 'Contact Us',   href: '#contact' },
    { icon: '🏛', label: 'Our Property', href: '#about' },
  ],
  hi: [
    { icon: '🤝', label: 'संपर्क',       href: '#contact' },
    { icon: '🏛', label: 'हमारी संपत्ति', href: '#about' },
  ],
};

export default function Navbar({ onHome }) {
  const { theme, toggle: toggleTheme } = useTheme();
  const { lang, toggle: toggleLang } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);

  const primary = PRIMARY_LINKS[lang];
  const secondary = SECONDARY_LINKS[lang];

  return (
    <>
      <nav className="navbar">
        {/* ── Row 1 ── */}
        <div className="navbar-top">
          <a href="#hero" className="navbar-logo" onClick={onHome ? (e) => { e.preventDefault(); onHome(); } : undefined}>
            <img
              src="https://savariya.s3.ap-south-1.amazonaws.com/logo/Gemini_Generated_Image_m70zwxm70zwxm70z-removebg-preview.png"
              alt="Savariya Logo"
              className="logo-img"
            />
            <span className="logo-text">SAVARIYA</span>
          </a>

          <div className="navbar-search">
            <input
              type="text"
              placeholder={lang === 'en' ? 'Search your next Destination' : 'अपना अगला गंतव्य खोजें'}
            />
            <button className="search-submit" aria-label="Search">
              <Search size={15} strokeWidth={2.4} />
            </button>
          </div>

          <div className="navbar-controls">
            <button className="nav-icon-btn" onClick={toggleTheme} title="Toggle theme">
              {theme === 'dark'
                ? <Sun size={18} strokeWidth={2} />
                : <Moon size={18} strokeWidth={2} />}
            </button>

            <button className="get-app-btn">
              <Smartphone size={15} strokeWidth={2} />
              <span>{lang === 'en' ? 'Get the App' : 'ऐप पाएं'}</span>
            </button>

            <a href="#select-room" className="login-btn">
              {lang === 'en' ? 'Book Now' : 'बुक करें'}
            </a>

            <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Row 2 ── */}
        <div className="navbar-bottom">
          <div className="navbar-bottom-inner">
            <ul className="navbar-links">
              {primary.map((l, i) => (
                <li key={i}>
                  <a href={l.href}>
                    <span className="nav-link-icon">{l.icon}</span>
                    <span>{l.label}</span>
                    {l.dropdown && <span className="dropdown-caret">▾</span>}
                    {l.badge && <span className="link-badge">{l.badge}</span>}
                  </a>
                </li>
              ))}
            </ul>

            <div className="navbar-links-secondary">
              {secondary.map((l, i) => (
                <a key={i} href={l.href} className="secondary-link">
                  <span className="nav-link-icon">{l.icon}</span>
                  <span>{l.label}</span>
                </a>
              ))}
              <button className="lang-btn" onClick={toggleLang}>
                {lang === 'en' ? 'हिं' : 'EN'}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile */}
        {menuOpen && (
          <div className="mobile-menu">
            {[...primary, ...secondary].map((l, i) => (
              <a key={i} href={l.href} onClick={() => setMenuOpen(false)}>
                <span>{l.icon}</span>{l.label}
              </a>
            ))}
            <div className="mobile-actions">
              <button className="nav-icon-btn" onClick={toggleTheme}>
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button className="lang-btn" onClick={toggleLang}>
                {lang === 'en' ? 'हिं' : 'EN'}
              </button>
            </div>
            <a href="#select-room" className="login-btn mobile-book-btn"
              onClick={() => setMenuOpen(false)}>
              {lang === 'en' ? 'Book Now' : 'बुक करें'}
            </a>
          </div>
        )}
      </nav>

      {/* Promo banner */}
      <div className="promo-banner">
        <span>
          {lang === 'en'
            ? <>Your holiday just got more premium 🏨 <strong>Introducing Savariya Stays!</strong></>
            : <>आपकी छुट्टी और बेहतर हो गई 🏨 <strong>सावरिया स्टेज़ पेश है!</strong></>}
        </span>
        <a href="#select-room" className="promo-cta">
          {lang === 'en' ? 'Discover Now' : 'अभी देखें'}
        </a>
      </div>
    </>
  );
}
