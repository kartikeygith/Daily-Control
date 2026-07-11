'use client';

import { useEffect, useRef, useState } from 'react';

const PAGE_SIZE = 8;
const LIST_OFFSET = 11; // first `LIST_OFFSET` articles are used by hero/cards sections above the list

/** Progressively reveals more items from `articles` as the sentinel scrolls into view. */
export function useInfiniteScroll(articles) {
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef(null);

  // Reset pagination whenever the underlying article set changes (new category/search).
  useEffect(() => {
    setPage(1);
  }, [articles]);

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node) return undefined;

    const totalVisible = LIST_OFFSET + page * PAGE_SIZE;
    if (totalVisible >= articles.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
          setIsLoadingMore(true);
          setTimeout(() => {
            setPage((p) => p + 1);
            setIsLoadingMore(false);
          }, 800);
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [articles.length, page, isLoadingMore]);

  const visibleList = articles.slice(LIST_OFFSET, LIST_OFFSET + page * PAGE_SIZE);
  const hasMore = LIST_OFFSET + page * PAGE_SIZE < articles.length;

  return { visibleList, sentinelRef, isLoadingMore, hasMore };
}
