import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './CancellationPolicy.css';

export default function CancellationPolicy() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(true);

  return (
    <section className="cancellation-section">
      <div className="cancellation-inner">
        <button className="cancel-header" onClick={() => setOpen(o => !o)}>
          <span>{t('cancellationTitle')}</span>
          {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {open && (
          <div className="cancel-body">
            <div className="timeline-wrap">
              <div className="timeline-bar" />
              <div className="timeline-marker timeline-marker--start">
                <div className="timeline-dot" />
                <span className="timeline-date">7 {lang === 'en' ? 'days prior' : 'दिन पहले'}</span>
              </div>
              <div className="timeline-marker timeline-marker--end">
                <div className="timeline-dot" />
                <span className="timeline-date">{lang === 'en' ? 'Check-in date' : 'चेक-इन तिथि'}</span>
              </div>
            </div>
            <p className="cancellation-text">{t('cancellationText')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
