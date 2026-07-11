export const STORAGE_KEY = 'dc2_api_token';
export const CACHE_PREFIX = 'dc2_cache_';
export const HISTORY_KEY = 'dc2_history';
export const THEME_KEY = 'dc2_theme';
export const CACHE_TTL = 30 * 60 * 1000; // 30 minutes
export const AUTO_REFRESH_INTERVAL = 30 * 60 * 1000;

export const CATEGORIES = [
  { key: 'general', label: 'All' },
  { key: 'technology', label: 'Tech' },
  { key: 'business', label: 'Business' },
  { key: 'sports', label: 'Sports' },
  { key: 'entertainment', label: 'Entertainment' },
  { key: 'science', label: 'Science' },
  { key: 'health', label: 'Health' },
];

export const TOPICS = [
  { n: 'Technology', k: 'technology', e: '💻' },
  { n: 'Business', k: 'business', e: '📈' },
  { n: 'Sports', k: 'sports', e: '⚽' },
  { n: 'Entertainment', k: 'entertainment', e: '🎬' },
  { n: 'Science', k: 'science', e: '🔬' },
  { n: 'Health', k: 'health', e: '🏥' },
];

export const TAGS = [
  'Markets', 'Apple', 'Tesla', 'NASA', 'OpenAI', 'Bitcoin', 'Google',
  'Climate', 'Olympics', 'WHO', 'SpaceX', 'Samsung', 'UN', 'ChatGPT',
  'Nvidia', 'Meta', 'Amazon', 'Fed', 'Crypto',
];

export const EMOJI_BY_CATEGORY = {
  technology: '💻',
  business: '📈',
  sports: '⚽',
  entertainment: '🎬',
  science: '🔬',
  health: '🏥',
  general: '🌐',
  politics: '🏛️',
};

export const BREAKING_TICKER_ITEMS = [
  { cat: 'TECH', text: 'NVIDIA announces H200 successor with 3x performance gains' },
  { cat: 'MARKETS', text: 'S&P 500 hits record high as Fed signals rate pause' },
  { cat: 'WORLD', text: 'G7 summit reaches landmark AI governance agreement' },
  { cat: 'SPORTS', text: 'Champions League draw announced — Real Madrid vs Bayern rematch' },
  { cat: 'TECH', text: 'Apple WWDC keynote reveals iOS 20 with on-device AI features' },
  { cat: 'SCIENCE', text: 'CERN discovers potential evidence of a fifth fundamental force' },
];
