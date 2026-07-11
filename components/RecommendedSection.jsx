'use client';

export default function RecommendedSection({ topCategory, articles, onOpen }) {
  if (!topCategory || !articles.length) return null;

  const recs = articles.filter((a) => a.cat === topCategory).slice(0, 4);
  if (!recs.length) return null;

  return (
    <div className="reco-section">
      <div className="reco-header">
        <span className="reco-icon">✦</span>
        <span className="reco-title">Recommended For You</span>
        <span className="reco-subtitle">Because you read {topCategory} articles</span>
      </div>
      <div className="reco-grid">
        {recs.map((a) => (
          <div
            key={a.id}
            className="reco-card"
            onClick={() => onOpen(a)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpen(a)}
          >
            <div className="reco-emoji" aria-hidden="true">{a.emoji}</div>
            <div className="reco-info">
              <div className="reco-ctitle">{a.title}</div>
              <div className="reco-cmeta">
                {a.source} · {a.time}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
