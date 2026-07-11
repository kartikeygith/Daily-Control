import { CACHE_PREFIX, CACHE_TTL, EMOJI_BY_CATEGORY } from './constants';
import { timeAgo } from './time';

/** Thrown for known, user-facing failure modes so the UI can react appropriately. */
export class NewsApiError extends Error {
  constructor(code, message) {
    super(message || code);
    this.code = code; // 'INVALID_KEY' | 'RATE_LIMIT' | 'API_ERROR' | 'NO_ARTICLES'
  }
}

function readCache(cat) {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + cat);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.ts < CACHE_TTL) return parsed.data;
  } catch {
    // ignore malformed cache
  }
  return null;
}

function writeCache(cat, data) {
  try {
    localStorage.setItem(CACHE_PREFIX + cat, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // storage may be full or unavailable; caching is a non-essential optimization
  }
}

/** Fetches raw articles for a category from TheNewsAPI, using a short-lived cache. */
export async function fetchNews(apiToken, cat = 'general', { force = false } = {}) {
  if (!force) {
    const cached = readCache(cat);
    if (cached) return cached;
  }

  const url = `https://api.thenewsapi.com/v1/news/top?api_token=${apiToken}&locale=us&language=en&categories=${cat}&limit=20`;
  const res = await fetch(url);

  if (res.status === 401 || res.status === 403) throw new NewsApiError('INVALID_KEY', 'Invalid API key');
  if (res.status === 429) throw new NewsApiError('RATE_LIMIT', 'Rate limit exceeded');
  if (!res.ok) throw new NewsApiError('API_ERROR', `API error ${res.status}`);

  const data = await res.json();
  const articles = (data.data || []).filter((a) => a.title && a.title.length > 10);
  writeCache(cat, articles);
  return articles;
}

/** Normalizes a raw TheNewsAPI article into the shape the UI renders. */
export function mapArticle(a) {
  const cat = (a.categories && a.categories[0]) || 'general';
  return {
    id: a.uuid || Math.random().toString(36).slice(2),
    title: a.title,
    summary: a.description || a.snippet || '',
    url: a.url,
    image: a.image_url || null,
    cat,
    catLabel: cat.charAt(0).toUpperCase() + cat.slice(1),
    source: a.source || 'Unknown',
    time: timeAgo(a.published_at),
    emoji: EMOJI_BY_CATEGORY[cat] || '📰',
  };
}
