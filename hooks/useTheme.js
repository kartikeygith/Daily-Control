'use client';

import { useCallback, useEffect, useState } from 'react';
import { THEME_KEY } from '@/lib/constants';

/**
 * Reads/writes the `data-theme` attribute on <html>. The initial value is set
 * synchronously by an inline script in the root layout (see app/layout.js) to
 * avoid a flash of the wrong theme; this hook just keeps React state in sync.
 */
export function useTheme() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    setTheme(current);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore storage errors (e.g. private browsing)
      }
      return next;
    });
  }, []);

  return { theme, toggleTheme };
}
