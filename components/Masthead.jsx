'use client';

import { useEffect, useState } from 'react';
import { formatMastheadDate } from '@/lib/time';

export default function Masthead({ articleCountLabel }) {
  const [dateLabel, setDateLabel] = useState('—');

  useEffect(() => {
    const update = () => setDateLabel(formatMastheadDate(new Date()));
    update();
    const id = setInterval(update, 60000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="masthead">
      <div className="masthead-brand">
        <span className="brand-eyebrow">★ Premium News Intelligence</span>
        <h1 className="brand-name">
          Daily <span className="ctrl">Control</span>
        </h1>
        <div className="brand-tagline">Real news. Zero noise.</div>
      </div>
      <div className="masthead-meta">
        <div className="meta-date">{dateLabel}</div>
        <div className="meta-stats">
          <div className="stat-chip">
            <div className="stat-dot" style={{ background: 'var(--accent)' }} />
            <span>{articleCountLabel || '—'}</span>
          </div>
          <div className="stat-chip">
            <div className="stat-dot" style={{ background: 'var(--green)' }} />
            <span>Live Feed</span>
          </div>
        </div>
      </div>
    </div>
  );
}
