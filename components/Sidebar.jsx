'use client';

import { useMemo } from 'react';
import { TAGS, TOPICS } from '@/lib/constants';
import { SidebarAd } from './AdSlot';

function TrendingWidget({ articles, onOpen }) {
  return (
    <div className="widget">
      <div className="widget-head">🔥 Trending</div>
      <div className="widget-body">
        {articles.slice(0, 5).map((a, i) => (
          <div
            key={a.id}
            className="trend-item"
            onClick={() => onOpen(a)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpen(a)}
          >
            <div className="trend-num">0{i + 1}</div>
            <div>
              <div className="trend-title">{a.title}</div>
              <div className="trend-meta">
                {a.catLabel} · {a.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PremiumWidget({ onPremiumClick }) {
  return (
    <div className="widget premium-widget">
      <div className="widget-head">⭐ Go Premium</div>
      <div className="widget-body">
        <p className="premium-desc">Unlock the full Daily Control experience — ad-free with early access.</p>
        <div className="premium-features">
          <div className="pf-item"><span className="pf-check">✓</span> Ad-free reading</div>
          <div className="pf-item"><span className="pf-check">✓</span> Quick article summaries</div>
          <div className="pf-item"><span className="pf-check">✓</span> Breaking news alerts</div>
          <div className="pf-item"><span className="pf-check">✓</span> Unlimited personalization</div>
        </div>
        <button type="button" className="premium-cta" onClick={onPremiumClick}>
          Start Free Trial →
        </button>
      </div>
    </div>
  );
}

function TopicsWidget({ onCategoryChange }) {
  // Deterministic per-topic counts (stable across renders/SSR) rather than
  // Math.random(), which would mismatch between server and client renders.
  const counts = useMemo(() => TOPICS.map((t, i) => 10 + ((t.k.length * 7 + i * 5) % 40)), []);

  return (
    <div className="widget">
      <div className="widget-head">📂 Browse Topics</div>
      <div className="widget-body">
        {TOPICS.map((t, i) => (
          <button key={t.k} type="button" className="topic-row" onClick={() => onCategoryChange(t.k)}>
            <span>
              {t.e} {t.n}
            </span>
            <span className="topic-count">{counts[i]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function NewsletterWidget({ onToast }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onToast('✓ Subscribed!', 'var(--green)');
  };

  return (
    <div className="widget">
      <div className="widget-head">✉️ Daily Digest</div>
      <div className="widget-body">
        <p className="nl-note" style={{ marginBottom: 10 }}>
          Top 5 stories every morning, hand-curated.
        </p>
        <form className="nl-form" onSubmit={handleSubmit}>
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input className="nl-input" type="email" id="nl-email" placeholder="your@email.com" required />
          <button type="submit" className="nl-btn">Subscribe Free</button>
        </form>
        <p className="nl-note" style={{ marginTop: 8 }}>
          No spam. <a href="#privacy" style={{ color: 'var(--cyan)' }}>Privacy Policy</a>.
        </p>
      </div>
    </div>
  );
}

function TagsWidget({ onSearchTag }) {
  return (
    <div className="widget">
      <div className="widget-head">🏷️ Popular Tags</div>
      <div className="widget-body">
        <div className="tag-cloud">
          {TAGS.map((t) => (
            <span key={t} className="tag" onClick={() => onSearchTag(t)} role="button" tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSearchTag(t)}>
              #{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({ articles, onOpen, onCategoryChange, onSearchTag, onPremiumClick, onToast }) {
  return (
    <aside className="sidebar">
      <TrendingWidget articles={articles} onOpen={onOpen} />

      <div className="sidebar-ad-sticky">
        <SidebarAd size="mpu" />
      </div>

      <PremiumWidget onPremiumClick={onPremiumClick} />
      <TopicsWidget onCategoryChange={onCategoryChange} />
      <NewsletterWidget onToast={onToast} />
      <TagsWidget onSearchTag={onSearchTag} />

      <SidebarAd size="halfPage" />
    </aside>
  );
}
