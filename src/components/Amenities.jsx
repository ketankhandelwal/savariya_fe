import { Wifi, Droplets, Lock, Wind, Tv, Shield, Zap, Coffee, Phone, CreditCard, Clock, WashingMachine } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './Amenities.css';

const amenities = [
  { icon: <Droplets size={22} />, key: 'hotWater' },
  { icon: <CreditCard size={22} />, key: 'cashPayment' },
  { icon: <Clock size={22} />, key: 'reception24' },
  { icon: <Coffee size={22} />, key: 'inHouseDining' },
  { icon: <WashingMachine size={22} />, key: 'laundry' },
  { icon: '💧', key: 'waterDispenser', isEmoji: true },
  { icon: '🛋️', key: 'commonArea', isEmoji: true },
  { icon: <Wind size={22} />, key: 'fans' },
  { icon: <Phone size={22} />, key: 'upiPayment' },
  { icon: <Lock size={22} />, key: 'lockers' },
  { icon: <Wifi size={22} />, key: 'freeWifi' },
  { icon: '🛏️', key: 'cleanBedding', isEmoji: true },
  { icon: <Droplets size={22} />, key: 'shower' },
  { icon: <Zap size={22} />, key: 'powerBackup' },
  { icon: <Shield size={22} />, key: 'cctv' },
];

export default function Amenities() {
  const { t } = useLang();
  return (
    <section id="amenities" className="amenities-section">
      <div className="amenities-inner">
        <h2 className="section-title">{t('amenitiesTitle')}</h2>
        <div className="amenities-grid">
          {amenities.map(a => (
            <div className="amenity-item" key={a.key}>
              <span className={`amenity-icon ${a.isEmoji ? 'emoji' : ''}`}>{a.icon}</span>
              <span className="amenity-label">{t(a.key)}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
