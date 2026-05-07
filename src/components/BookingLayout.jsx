import { Trash2 } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import About from './About';
import KnowBefore from './KnowBefore';
import SelectRoom from './SelectRoom';
import './BookingLayout.css';

const TAX_RATE = 0.05;
const TODAY = new Date();

const fmtDate = (d) =>
  d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

export default function BookingLayout({ cart = {}, onAdd, onRemove, onDelete, onBookNow }) {
  const { lang } = useLang();

  const nights = 1;
  const items = Object.values(cart).filter((i) => i.qty > 0);
  const subtotal = items.reduce((s, i) => s + i.room.price * i.qty * nights, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  return (
    <div className="booking-layout">
      <div className="booking-main">
        <About />
        <KnowBefore />
        <SelectRoom cart={cart} onAdd={onAdd} onRemove={onRemove} />
      </div>

      <aside className="booking-sidebar">
        <div className="price-card">
          {items.length === 0 ? (
            <>
              <div className="price-top">
                <div>
                  <span className="from-label">From ₹299</span>
                  <span className="per-night">/night</span>
                </div>
                <span className="currency-tag">₹ INR</span>
              </div>
              <a href="#select-room" className="select-rooms-btn">
                {lang === 'en' ? 'Select Rooms' : 'कमरे चुनें'}
              </a>
            </>
          ) : (
            <>
              <div className="summary-header">
                <div>
                  <h3 className="summary-title">{lang === 'en' ? 'Booking Summary' : 'बुकिंग सारांश'}</h3>
                  <p className="summary-sub">
                    {nights} {lang === 'en' ? 'night starting from' : 'रात'}{' '}
                    <span className="summary-date">{fmtDate(TODAY)}</span>
                  </p>
                </div>
                <span className="currency-tag">₹ INR</span>
              </div>

              <div className="summary-items">
                {items.map(({ room, qty }) => (
                  <div className="summary-item" key={room.id}>
                    <div className="summary-item-top">
                      <span className="summary-item-name">{room.name} × {qty}</span>
                      <button className="summary-delete" onClick={() => onDelete(room.id)}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <div className="summary-item-price">
                      ₹{room.price} × {nights} {lang === 'en' ? 'night' : 'रात'}{' '}
                      <strong>₹{room.price * qty * nights}</strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-divider" />
              <div className="summary-row">
                <span>{lang === 'en' ? 'Tax' : 'कर'}</span>
                <span>₹{tax}</span>
              </div>
              <div className="summary-row summary-grand">
                <span>{lang === 'en' ? 'Grand Total' : 'कुल राशि'}</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row summary-payable">
                <span>{lang === 'en' ? 'Payable Now' : 'अभी देय'}</span>
                <span>₹{total}</span>
              </div>

              <button className="book-now-btn" onClick={onBookNow}>
                {lang === 'en' ? 'Book Now' : 'अभी बुक करें'}
              </button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
