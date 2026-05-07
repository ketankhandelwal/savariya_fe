import { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import Navbar from './Navbar';
import Footer from './Footer';
import './BookingPage.css';

const TAX_RATE = 0.05;
const TODAY = new Date();
const TOMORROW = new Date(TODAY);
TOMORROW.setDate(TODAY.getDate() + 1);

const fmtDate = (d) =>
  d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

const NATIONALITIES = ['India', 'Afghanistan', 'Australia', 'Bangladesh', 'Canada', 'France', 'Germany',
  'Nepal', 'Pakistan', 'Singapore', 'Sri Lanka', 'United Kingdom', 'United States', 'Other'];

function GuestForm({ index, isPrimary }) {
  return (
    <div className="guest-block">
      <h3 className="guest-heading">Guest {index + 1}</h3>
      <div className="guest-grid">
        <div className="form-group">
          <label>Full Name (as per ID){isPrimary ? ' *' : ''}</label>
          <input type="text" placeholder={isPrimary ? 'Ketan Khandelwal' : 'Full Name (as per ID)'} />
        </div>
        <div className="form-group">
          <label>Email{isPrimary ? ' *' : ' (Optional)'}</label>
          <input type="email" placeholder="Email" />
        </div>
        <div className="form-group">
          <label>Date of Birth (DD/MM/YYYY){isPrimary ? '' : ' (Optional)'}</label>
          <input type="text" placeholder="DD/MM/YYYY" />
        </div>
        <div className="form-group">
          <label>Mobile Number *</label>
          <div className="phone-input">
            <span className="phone-code">🇮🇳 +91</span>
            <input type="tel" placeholder="Mobile Number" />
          </div>
        </div>
        <div className="form-group form-group--full">
          <label>Gender</label>
          <div className="radio-group">
            {['Male', 'Female', 'Other'].map((g) => (
              <label key={g} className="radio-label">
                <input type="radio" name={`gender-${index}`} value={g} defaultChecked={g === 'Male'} />
                {g}
              </label>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label>Nationality{isPrimary ? '' : ' (Optional)'}</label>
          <div className="select-wrap">
            <select defaultValue="India">
              {NATIONALITIES.map((n) => <option key={n}>{n}</option>)}
            </select>
            <ChevronDown size={14} className="select-chevron" />
          </div>
        </div>
        <div className="form-group form-group--full">
          <label>Address (Optional)</label>
          <input type="text" placeholder="Address (Optional)" />
        </div>
      </div>
      {isPrimary && (
        <label className="save-profile-check">
          <input type="checkbox" />
          Save above details to my profile
        </label>
      )}
    </div>
  );
}

export default function BookingPage({ cart, onBack }) {
  const { lang } = useLang();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [policyOpen, setPolicyOpen] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [coupon, setCoupon] = useState('');

  const nights = 1;
  const items = Object.values(cart).filter((i) => i.qty > 0);
  const totalBeds = items.reduce((s, i) => s + i.qty, 0);
  const subtotal = items.reduce((s, i) => s + i.room.price * i.qty * nights, 0);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  return (
    <>
      <Navbar onHome={onBack} />
      <div className="bp-page">
        <div className="bp-inner">
          {/* ── Left: Form ── */}
          <div className="bp-left">
            <button className="bp-back" onClick={onBack}>
              <ArrowLeft size={16} /> {lang === 'en' ? 'Confirm & Pay' : 'पुष्टि करें और भुगतान करें'}
            </button>

            <h2 className="bp-title">{lang === 'en' ? 'Guest Details' : 'अतिथि विवरण'}</h2>

            {Array.from({ length: Math.max(totalBeds, 1) }).map((_, i) => (
              <GuestForm key={i} index={i} isPrimary={i === 0} />
            ))}

            {/* Policies */}
            <div className="bp-policy-accordion">
              <button className="bp-acc-header" onClick={() => setCancelOpen((o) => !o)}>
                <span>Cancellation Policy</span>
                {cancelOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {cancelOpen && (
                <div className="bp-acc-body">
                  <p>No date modifications or stay duration reductions are allowed within the 7-day window prior to the check-in date. Any such requests will be treated as cancellations.</p>
                </div>
              )}
            </div>

            <div className="bp-policy-accordion">
              <button className="bp-acc-header" onClick={() => setPolicyOpen((o) => !o)}>
                <span>Property Policy</span>
                {policyOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {policyOpen && (
                <div className="bp-acc-body">
                  <ul>
                    <li>Guests are typically required to make a 2% advance payment at the time of booking.</li>
                    <li>Standard check-in time is 1 PM and the standard check-out time is 10 AM.</li>
                    <li>Children below 18 years of age are not permitted at any property.</li>
                    <li>All guests are required to secure their belongings at all times.</li>
                    <li>Note: No pets are allowed at the property.</li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* ── Right: Summary ── */}
          <aside className="bp-summary">
            <div className="bp-summary-card">
              <h3 className="summary-title">
                {lang === 'en' ? 'Summary' : 'सारांश'}
              </h3>
              <p className="summary-sub">
                {nights} {lang === 'en' ? 'night starting from' : 'रात'}{' '}
                <span className="summary-date">{fmtDate(TODAY)}</span>
              </p>

              <div className="bp-room-list">
                {items.map(({ room, qty }) => (
                  <div className="bp-room-row" key={room.id}>
                    <img src={room.image} alt={room.name} className="bp-room-thumb" />
                    <div className="bp-room-info">
                      <span className="bp-room-name">{room.name} × {qty}</span>
                      <span className="bp-room-price">₹{room.price} × {nights} night</span>
                    </div>
                    <span className="bp-room-total">₹{room.price * qty}</span>
                  </div>
                ))}
              </div>

              {/* Coupon */}
              <div className="bp-coupon">
                <span className="bp-coupon-label">Have Coupon Code?</span>
                <div className="bp-coupon-row">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                  />
                  <button className="bp-coupon-apply">Apply</button>
                </div>
              </div>

              <div className="bp-summary-divider" />

              <div className="bp-totals">
                <div className="bp-total-row">
                  <span>Stay Total</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="bp-total-row">
                  <span>Tax Total ⓘ</span>
                  <span>₹{tax}</span>
                </div>
                <div className="bp-total-row bp-grand">
                  <span>Grand Total</span>
                  <span>₹{total}</span>
                </div>
                <div className="bp-total-row bp-payable">
                  <span>Payable Now</span>
                  <span>₹{total}</span>
                </div>
              </div>

              {/* T&C checkboxes */}
              <div className="bp-tnc">
                <label className="bp-check-label">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                  I acknowledge and accept the terms and conditions mentioned in the Property Policy & Cancellation Policy above.
                </label>
                <label className="bp-check-label">
                  <input type="checkbox" defaultChecked />
                  I understand that anyone above 18 years of age can be allowed in the property.
                </label>
              </div>

              <button className="bp-confirm-btn" disabled={!agreed}>
                {lang === 'en' ? 'Confirm & Pay' : 'पुष्टि करें और भुगतान करें'}
              </button>
            </div>
          </aside>
        </div>
      </div>
      <Footer />
    </>
  );
}
