'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AUTO_REFRESH_INTERVAL, STORAGE_KEY } from '@/lib/constants';
import { DEMO_ARTICLES } from '@/lib/demoArticles';
import { NewsApiError, fetchNews, mapArticle } from '@/lib/newsApi';

/**
 * Owns the article feed: current category, API token, loading state, and the
 * demo-data fallback used whenever there is no key or a request fails.
 */
export function useNews({ onToast } = {}) {
  const [apiToken, setApiToken] = useState('');
  const [category, setCategory] = useState('general');
  const [articles, setArticles] = useState(DEMO_ARTICLES);
  const [isDemo, setIsDemo] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [needsSetup, setNeedsSetup] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const toastRef = useRef(onToast);
  toastRef.current = onToast;

  useEffect(() => {
    try {
      setApiToken(localStorage.getItem(STORAGE_KEY) || '');
    } catch {
      setApiToken('');
    }
  }, []);

  const loadDemo = useCallback(() => {
    setArticles(DEMO_ARTICLES);
    setIsDemo(true);
  }, []);

  const loadNews = useCallback(
    async (cat, token, { force = false, silent = false } = {}) => {
      if (!token) {
        setNeedsSetup(true);
        loadDemo();
        return;
      }
      setNeedsSetup(false);
      setIsLoading(true);
      try {
        const raw = await fetchNews(token, cat, { force });
        const mapped = raw.map(mapArticle);
        if (!mapped.length) throw new NewsApiError('NO_ARTICLES', 'No articles returned');
        setArticles(mapped);
        setIsDemo(false);
        setLastUpdated(new Date());
        if (force && !silent) toastRef.current?.(`✓ Feed refreshed — ${mapped.length} articles`, 'var(--cyan)');
      } catch (err) {
        if (err instanceof NewsApiError && err.code === 'INVALID_KEY') {
          try {
            localStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
          setApiToken('');
          setNeedsSetup(true);
          toastRef.current?.('⚠ Invalid API key. Please re-enter.', 'var(--gold)');
        } else if (err instanceof NewsApiError && err.code === 'RATE_LIMIT') {
          toastRef.current?.('⚠ Rate limit — showing cached demo data', 'var(--gold)');
        } else {
          toastRef.current?.(`⚠ ${err.message} — showing demo data`, 'var(--gold)');
        }
        loadDemo();
      } finally {
        setIsLoading(false);
      }
    },
    [loadDemo]
  );

  // Initial load once we know whether a token exists.
  const didInit = useRef(false);
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    if (!apiToken) {
      setNeedsSetup(true);
      loadDemo();
    } else {
      loadNews(category, apiToken, { force: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiToken]);

  // Auto-refresh on an interval while a real key is configured.
  useEffect(() => {
    if (!apiToken) return undefined;
    const id = setInterval(() => {
      loadNews(category, apiToken, { force: true, silent: true });
    }, AUTO_REFRESH_INTERVAL);
    return () => clearInterval(id);
  }, [apiToken, category, loadNews]);

  const changeCategory = useCallback(
    (cat) => {
      setCategory(cat);
      loadNews(cat, apiToken, { force: false });
    },
    [apiToken, loadNews]
  );

  const refresh = useCallback(() => {
    loadNews(category, apiToken, { force: true });
  }, [apiToken, category, loadNews]);

  const saveApiKey = useCallback(
    (key) => {
      const trimmed = key.trim();
      if (!trimmed) {
        toastRef.current?.('⚠ Please enter your API token', 'var(--gold)');
        return;
      }
      try {
        localStorage.setItem(STORAGE_KEY, trimmed);
      } catch {
        // ignore
      }
      setApiToken(trimmed);
      setNeedsSetup(false);
      toastRef.current?.('✓ API key saved! Loading live news…', 'var(--cyan)');
      loadNews(category, trimmed, { force: true });
    },
    [category, loadNews]
  );

  return {
    category,
    articles,
    isDemo,
    isLoading,
    needsSetup,
    lastUpdated,
    changeCategory,
    refresh,
    saveApiKey,
  };
}
