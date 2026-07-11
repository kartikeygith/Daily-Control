'use client';

import { useCallback, useMemo, useState } from 'react';
import { HISTORY_KEY } from '@/lib/constants';

function readHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '{}');
  } catch {
    return {};
  }
}

/** Tracks which categories the reader opens most, to power "Recommended for you". */
export function useReadingHistory() {
  const [history, setHistory] = useState(() => (typeof window !== 'undefined' ? readHistory() : {}));

  const trackRead = useCallback((cat) => {
    setHistory((prev) => {
      const next = { ...prev, [cat]: (prev[cat] || 0) + 1 };
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const topCategory = useMemo(() => {
    const entries = Object.entries(history).sort((a, b) => b[1] - a[1]);
    return entries[0]?.[0] || null;
  }, [history]);

  return { trackRead, topCategory };
}
