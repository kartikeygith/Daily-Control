'use client';

import ArticleImage from './ArticleImage';
import CategoryChip from './CategoryChip';

const SECONDARY_CLASSES = ['b-tall', 'b-wide', 'b-wide', 'b-med', 'b-med'];

function BentoSkeleton() {
  return (
    <>
      <div className="bento-card b-hero skel" style={{ minHeight: 420 }} />
      <div className="bento-card b-tall skel" style={{ minHeight: 200 }} />
      <div className="bento-card b-tall skel" style={{ minHeight: 200 }} />
    </>
  );
}

export default function BentoGrid({ articles, isLoading, onOpen }) {
  if (isLoading && !articles.length) {
    return (
      <div className="bento" id="bento-grid">
        <BentoSkeleton />
      </div>
    );
  }

  if (!articles.length) return <div className="bento" id="bento-grid" />;

  const [hero, ...rest] = articles;
  const secondary = rest.slice(0, 4);

  return (
    <div className="bento" id="bento-grid">
      <article
        className="bento-card b-hero"
        onClick={() => onOpen(hero)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpen(hero)}
      >
        <ArticleImage
          article={hero}
          className="bento-img"
          style={{ position: 'absolute', inset: 0, height: '100%', minHeight: 'unset', width: '100%' }}
          priority
        />
        <div className="hero-gradient" />
        <div className="bento-body" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 2 }}>
          <div className="bento-cat">
            <CategoryChip cat={hero.cat} label={hero.catLabel} />
            <span className="new-badge">LIVE</span>
          </div>
          <h2 className="bento-title">{hero.title}</h2>
          <div className="bento-footer">
            <div className="bento-meta">
              {hero.source} <span>·</span> {hero.time}
            </div>
            <span className="bento-read">Read →</span>
          </div>
        </div>
      </article>

      {secondary.map((a, i) => (
        <article
          key={a.id}
          className={`bento-card ${SECONDARY_CLASSES[i] || 'b-med'}`}
          onClick={() => onOpen(a)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onOpen(a)}
        >
          <ArticleImage article={a} className="bento-img" />
          <div className="bento-body">
            <div className="bento-cat">
              <CategoryChip cat={a.cat} label={a.catLabel} />
            </div>
            <h3 className="bento-title">{a.title}</h3>
            {i < 2 && <p className="bento-excerpt">{(a.summary || '').substring(0, 100)}</p>}
            <div className="bento-footer">
              <div className="bento-meta">
                {a.source} <span>·</span> {a.time}
              </div>
              <span className="bento-read">Read →</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
