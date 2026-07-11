'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import CategoryChip from './CategoryChip';
import { InjectedAd } from './AdSlot';
import { buildArticleParagraphs, buildTldrPoints } from '@/lib/articleContent';

const TLDR_GENERATE_DELAY_MS = 1200;

export default function ArticleModal({ article, onClose }) {
  const [tldrOpen, setTldrOpen] = useState(false);
  const [tldrPoints, setTldrPoints] = useState(null);
  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!article) return undefined;
    setTldrOpen(false);
    setTldrPoints(null);
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const timer = setTimeout(() => setTldrPoints(buildTldrPoints(article)), TLDR_GENERATE_DELAY_MS);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      clearTimeout(timer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const paragraphs = buildArticleParagraphs(article);

  const handleBgClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div
      className="modal-overlay open"
      id="modal-overlay"
      ref={overlayRef}
      onClick={handleBgClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal" id="modal">
        <div className="modal-header">
          <div className="modal-cat-title">
            <div style={{ marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <CategoryChip cat={article.cat} label={article.catLabel} />
            </div>
            <div
              id="modal-title"
              style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', lineHeight: 1.3, color: 'var(--text)' }}
            >
              {article.title}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '.62rem',
                color: 'var(--text3)',
                marginTop: 8,
                display: 'flex',
                gap: 10,
                alignItems: 'center',
              }}
            >
              <span>{article.source}</span>
              <span>·</span>
              <span>{article.time}</span>
              <span>·</span>
              <span>4 min read</span>
            </div>
          </div>
          <button type="button" className="modal-close" onClick={onClose} ref={closeButtonRef} aria-label="Close article">
            ✕
          </button>
        </div>

        <div className="tldr-toggle">
          <button
            type="button"
            className="tldr-btn"
            onClick={() => setTldrOpen((v) => !v)}
            aria-expanded={tldrOpen}
          >
            <span>📌 TL;DR — Summary</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="tldr-badge">{tldrOpen ? 'HIDE' : 'SHOW'}</span>
            </div>
          </button>
          <div className={`tldr-content${tldrOpen ? ' open' : ''}`}>
            <div className="tldr-body">
              {tldrPoints === null ? (
                <div className="tldr-generating">
                  <span>Generating summary</span>
                  <div className="gen-dots">
                    <span>.</span><span>.</span><span>.</span>
                  </div>
                </div>
              ) : (
                tldrPoints.map((p, i) => (
                  <div className="tldr-point" key={i}>{p}</div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="article-text">
            {paragraphs.map((p, i) => (
              <Fragment key={i}>
                <p>{i === paragraphs.length - 1 ? <em>{p}</em> : p}</p>
                {i === 1 && <InjectedAd variant="articleTop" />}
                {i === 4 && <InjectedAd variant="articleMid" />}
              </Fragment>
            ))}
          </div>
          <a href={article.url} target="_blank" rel="nofollow noopener noreferrer" className="source-link">
            Read full article at {article.source} →
          </a>
        </div>
      </div>
    </div>
  );
}
