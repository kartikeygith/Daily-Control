'use client';

import ArticleImage from './ArticleImage';
import CategoryChip from './CategoryChip';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';

export default function NewsList({ articles, onOpen }) {
  const { visibleList, sentinelRef, isLoadingMore, hasMore } = useInfiniteScroll(articles);

  return (
    <>
      <div className="sec-hd">
        <span className="sec-title">More Stories</span>
        <div className="sec-line" />
      </div>
      <div>
        {visibleList.map((a, i) => (
          <div
            key={a.id}
            className="list-item"
            style={{ animationDelay: `${(i % 8) * 0.05}s` }}
            onClick={() => onOpen(a)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onOpen(a)}
          >
            <ArticleImage article={a} className="list-thumb" style={{ width: 88, height: 64, borderRadius: 8 }} />
            <div>
              <CategoryChip cat={a.cat} label={a.catLabel} />
              <div className="list-title" style={{ marginTop: 5 }}>{a.title}</div>
              <div className="list-meta">
                {a.source} · {a.time}
              </div>
            </div>
          </div>
        ))}
      </div>
      {hasMore && (
        <div className={`inf-loader${isLoadingMore ? ' show' : ''}`} ref={sentinelRef}>
          <div className="inf-dots">
            <div className="inf-dot" />
            <div className="inf-dot" />
            <div className="inf-dot" />
          </div>
        </div>
      )}
    </>
  );
}
