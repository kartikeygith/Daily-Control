'use client';

import { useEffect, useState } from 'react';

/** Tracks scroll progress (0-100) and whether the page has scrolled past a threshold. */
export function useReadingProgress(scrolledThreshold = 60) {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = null;

    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const pct = max > 0 ? (el.scrollTop / max) * 100 : 0;
      setProgress(pct);
      setScrolled(el.scrollTop > scrolledThreshold);
      raf = null;
    };

    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [scrolledThreshold]);

  return { progress, scrolled };
}
