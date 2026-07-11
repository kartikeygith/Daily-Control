'use client';

import { useEffect, useState } from 'react';
import { BREAKING_TICKER_ITEMS } from '@/lib/constants';

/**
 * Periodically appends a simulated "breaking" item to the ticker feed, in
 * addition to the real article headlines it is seeded with.
 */
export function useLiveTicker(seedItems) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(seedItems);
  }, [seedItems]);

  useEffect(() => {
    const addRandomItem = () => {
      const item = BREAKING_TICKER_ITEMS[Math.floor(Math.random() * BREAKING_TICKER_ITEMS.length)];
      setItems((prev) => [...prev, { ...item, _key: `${Date.now()}-${Math.random()}` }]);
    };
    const timeout = setTimeout(addRandomItem, 2000);
    const interval = setInterval(addRandomItem, 8000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return items;
}
