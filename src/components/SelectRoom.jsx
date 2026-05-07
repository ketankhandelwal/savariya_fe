import { Wifi, Droplets, Lock, Wind, Tv, AirVent, Coffee } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './SelectRoom.css';

const ROOMS = [
  {
    id: 1,
    name: '6 Bed Mixed Dorm (with AC)',
    nameHi: '6 बेड मिक्स्ड डॉर्म (AC सहित)',
    desc: 'A bed in a mixed dormitory with private lockers, AC, and a shared ensuite washroom.',
    descHi: 'साझा बाथरूम के साथ एक मिक्स्ड डॉर्म में बेड।',
    price: 299,
    origPrice: 499,
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80',
    amenities: [<Wifi size={15} />, <Lock size={15} />, <Droplets size={15} />, <Wind size={15} />, <AirVent size={15} />, <Coffee size={15} />],
  },
  {
    id: 2,
    name: '4 Bed Male Dorm',
    nameHi: '4 बेड पुरुष डॉर्म',
    desc: 'A bed in a male-only dorm with clean bedding and storage space.',
    descHi: 'पुरुषों के डॉर्म में बेड, साफ बिस्तर और स्टोरेज।',
    price: 299,
    origPrice: 449,
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    amenities: [<Wifi size={15} />, <Lock size={15} />, <Droplets size={15} />, <Wind size={15} />, <AirVent size={15} />],
    gender: 'male',
  },
  {
    id: 3,
    name: '4 Bed Female Dorm',
    nameHi: '4 बेड महिला डॉर्म',
    desc: 'A bed in a female-only dorm with clean bedding and storage space.',
    descHi: 'महिलाओं के डॉर्म में बेड, साफ बिस्तर और स्टोरेज।',
    price: 299,
    origPrice: 449,
    image: 'https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=600&q=80',
    amenities: [<Wifi size={15} />, <Lock size={15} />, <Droplets size={15} />, <Wind size={15} />, <AirVent size={15} />, <Tv size={15} />],
    gender: 'female',
  },
];

const TODAY = new Date();
const TOMORROW = new Date(TODAY);
TOMORROW.setDate(TODAY.getDate() + 1);
const fmtPill = (d) => d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });

export default function SelectRoom({ cart = {}, onAdd, onRemove }) {
  const { lang } = useLang();

  return (
    <section id="select-room" className="select-room-section">
      <div className="select-room-inner">
        <div className="room-header">
          <h2 className="section-title">
            {lang === 'en' ? 'Select Room' : 'कमरा चुनें'}
          </h2>
          <div className="date-bar">
            <div className="date-pill">
              <span className="date-label">{lang === 'en' ? 'Check-in' : 'चेक-इन'}</span>
              <span className="date-val">{fmtPill(TODAY)}</span>
            </div>
            <span className="date-arrow">→</span>
            <div className="date-pill">
              <span className="date-label">{lang === 'en' ? 'Check-out' : 'चेक-आउट'}</span>
              <span className="date-val">{fmtPill(TOMORROW)}</span>
            </div>
          </div>
        </div>

        <div className="rooms-list">
          {ROOMS.map((room) => {
            const qty = cart[room.id]?.qty ?? 0;
            return (
              <div key={room.id} className="room-card">
                <div className="room-img-wrap">
                  <img src={room.image} alt={room.name} />
                  {room.gender && (
                    <span className={`gender-badge ${room.gender}`}>
                      {room.gender === 'male' ? '♂ Male' : '♀ Female'}
                    </span>
                  )}
                </div>

                <div className="room-details">
                  <div className="room-top">
                    <div>
                      <h3 className="room-name">
                        {lang === 'en' ? room.name : room.nameHi}
                      </h3>
                      <p className="room-desc">
                        {lang === 'en' ? room.desc : room.descHi}
                      </p>
                    </div>
                  </div>

                  <div className="room-amenity-icons">
                    {room.amenities.map((icon, i) => (
                      <span key={i} className="amenity-chip">{icon}</span>
                    ))}
                  </div>

                  <div className="room-bottom">
                    <div className="room-price-wrap">
                      <span className="exclusive-tag">EXCLUSIVE OFFER</span>
                      <div className="price-row">
                        <span className="room-price">₹{room.price}</span>
                        <span className="orig-price">₹{room.origPrice}</span>
                        <span className="per-n">/ {lang === 'en' ? 'night' : 'रात'}</span>
                      </div>
                    </div>

                    <div className="qty-control">
                      <button
                        className="qty-btn qty-minus"
                        onClick={() => onRemove(room)}
                        disabled={qty === 0}
                      >
                        −
                      </button>
                      <span className="qty-count">{qty}</span>
                      <button
                        className="qty-btn qty-plus"
                        onClick={() => onAdd(room)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
