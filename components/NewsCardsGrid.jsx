'use client';

import ArticleImage from './ArticleImage';
import CategoryChip from './CategoryChip';

function CardSkeleton() {
  return (
    <div className="news-card">
      <div className="skel" style={{ height: 180 }} />
      <div className="card-body">
        <div className="skel" style={{ height: 10, width: 60, borderRadius: 10, marginBottom: 10 }} />
        <div className="skel" style={{ height: 18, marginBottom: 8 }} />
        <div className="skel" style={{ height: 14, width: '80%' }} />
      </div>
    </div>
  );
}

export default function NewsCardsGrid({ articles, isLoading, onOpen, badgeLabel }) {
  const slice = articles.slice(5, 11);

  return (
    <>
      <div className="sec-hd">
        <span className="sec-title">Latest News</span>
        <div className="sec-line" />
        <span className="sec-badge">{badgeLabel}</span>
      </div>
      <div className="cards-grid">
        {isLoading && !articles.length
          ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          : slice.map((a, i) => (
              <article
                key={a.id}
                className="news-card"
                style={{ animationDelay: `${i * 0.07}s` }}
                onClick={() => onOpen(a)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpen(a)}
              >
                <ArticleImage article={a} className="card-img" />
                <div className="card-body">
                  <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <CategoryChip cat={a.cat} label={a.catLabel} />
                    {i === 0 && <span className="hot-badge">HOT</span>}
                  </div>
                  <h3 className="card-title">{a.title}</h3>
                  <p className="card-exc">{(a.summary || '').substring(0, 110)}</p>
                  <div className="card-foot">
                    <div className="card-meta">
                      {a.source} · {a.time} · 3 min read
                    </div>
                    <span className="card-arrow">→</span>
                  </div>
                </div>
              </article>
            ))}
      </div>
    </>
  );
}
