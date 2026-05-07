import { Images } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './Hero.css';

const IMAGES = [
  'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=900&q=80',
  'https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=700&q=80',
  'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80',
  'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=700&q=80',
];

export default function Hero() {
  const { lang } = useLang();

  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">

        {/* Title */}
        <h1 className="hero-title">Shree Savariya Seth Lodge</h1>

        {/* 18+ Tag */}
        <div className="hero-tag">
          <span className="tag-badge">18+</span>
          {lang === 'en'
            ? 'Only for guests aged 18 & above'
            : 'केवल 18 वर्ष व अधिक आयु के अतिथियों के लिए'}
        </div>

        {/* ── Photo Grid: 1 large left · 1 tall center · 2 stacked right ── */}
        <div className="hero-grid">
          <div className="hero-img hero-img--large">
            <img src={IMAGES[0]} alt="Shree Savariya Seth Lodge – dormitory room in Pratapgarh UP" loading="eager" />
          </div>
          <div className="hero-img hero-img--tall">
            <img src={IMAGES[1]} alt="Shree Savariya Seth Lodge – clean beds and lockers" loading="lazy" />
          </div>
          <div className="hero-col-right">
            <div className="hero-img">
              <img src={IMAGES[2]} alt="Shree Savariya Seth Lodge – common area Pratapgarh" loading="lazy" />
            </div>
            <div className="hero-img">
              <img src={IMAGES[3]} alt="Shree Savariya Seth Lodge – affordable stay Pratapgarh UP" loading="lazy" />
            </div>
            <button className="see-all-btn">
              <Images size={14} strokeWidth={2} />
              {lang === 'en' ? 'See all photos' : 'सभी फ़ोटो देखें'}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
