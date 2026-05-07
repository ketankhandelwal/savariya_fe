import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLang } from '../contexts/LangContext';
import './PropertyPolicy.css';

export default function PropertyPolicy() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);

  const policies = ['policy1','policy2','policy3','policy4','policy5','policy6','policy7','policy8','policy9','policy10'];

  return (
    <section className="policy-section">
      <div className="policy-inner">
        <div className="accordion">
          <button className="accordion-header" onClick={() => setOpen(o => !o)}>
            <span>{t('policyTitle')}</span>
            {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
          {open && (
            <div className="accordion-body">
              <ul className="policy-list">
                {policies.map(p => (
                  <li key={p}>{t(p)}</li>
                ))}
              </ul>
              <p className="policy-note">{t('policyNote')}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
