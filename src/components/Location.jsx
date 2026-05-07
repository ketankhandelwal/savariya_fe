import { MapPin, Navigation } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './Location.css';

export default function Location() {
  const { t } = useLang();

  return (
    <section id="location" className="location-section">
      <div className="location-inner">
        <div className="location-header">
          <div>
            <h2 className="section-title">{t('locationTitle')}</h2>
            <p className="location-address">{t('locationAddress')}</p>
          </div>
          <a
            href="https://maps.google.com/?q=Shree+Savariya+Seth+Lodge+Pratapgarh"
            target="_blank"
            rel="noopener noreferrer"
            className="view-on-map-btn"
          >
            <MapPin size={14} />
            {t('viewOnMap')}
          </a>
        </div>

        <div className="map-container">
          <iframe
            title="Pratapgarh Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=81.88%2C25.85%2C81.96%2C25.93&layer=mapnik&marker=25.889%2C81.925"
            width="100%"
            height="360"
            style={{ border: 0 }}
            loading="lazy"
          />
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=Shree+Savariya+Seth+Lodge+Pratapgarh"
            target="_blank"
            rel="noopener noreferrer"
            className="how-to-reach-btn"
          >
            <Navigation size={14} />
            {t('howToReach')}
          </a>
        </div>
      </div>
    </section>
  );
}
