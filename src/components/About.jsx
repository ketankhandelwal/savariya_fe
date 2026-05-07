import { useState } from 'react';
import { useLang } from '../contexts/LangContext';
import './About.css';

export default function About() {
  const { t, lang } = useLang();
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <h2 className="section-title">{t('aboutTitle')}</h2>
        <p className="about-text">{t('aboutText')}</p>
        {expanded && <p className="about-text about-text-more">{t('aboutText2')}</p>}
        <button className="view-more-btn" onClick={() => setExpanded(e => !e)}>
          {expanded ? (lang === 'hi' ? 'कम देखें' : 'View Less') : t('viewMore')}
        </button>
      </div>
    </section>
  );
}
