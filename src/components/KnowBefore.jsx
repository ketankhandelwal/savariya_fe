import { useLang } from '../contexts/LangContext';
import './KnowBefore.css';

const items = [
  { icon: '🔞', labelKey: 'ageRestriction', valueKey: 'ageValue' },
  { icon: '👥', labelKey: 'groupSize', valueKey: 'groupValue' },
  { icon: '🕛', labelKey: 'checkIn', valueKey: 'checkInValue' },
  { icon: '🕙', labelKey: 'checkOut', valueKey: 'checkOutValue' },
  { icon: '🚫', labelKey: 'alcohol', valueKey: 'alcoholValue' },
  { icon: '🚷', labelKey: 'outsiders', valueKey: 'outsidersValue' },
  { icon: '🅿️', labelKey: 'parking', valueKey: 'parkingValue' },
  { icon: '🍽️', labelKey: 'food', valueKey: 'foodValue' },
];

export default function KnowBefore() {
  const { t } = useLang();
  return (
    <section className="knowbefore-section">
      <div className="knowbefore-inner">
        <h2 className="section-title">{t('knowTitle')}</h2>
        <div className="know-grid">
          {items.map(item => (
            <div className="know-card" key={item.labelKey}>
              <span className="know-icon">{item.icon}</span>
              <div>
                <p className="know-label">{t(item.labelKey)}</p>
                <p className="know-value">{t(item.valueKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
