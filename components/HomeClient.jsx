'use client';

import { useCallback, useMemo, useState } from 'react';

import ReadingProgress from './ReadingProgress';
import Navbar from './Navbar';
import LiveTicker from './LiveTicker';
import { LeaderboardAd, SmartAd } from './AdSlot';
import Masthead from './Masthead';
import StatusBar from './StatusBar';
import SetupBanner from './SetupBanner';
import BentoGrid from './BentoGrid';
import RecommendedSection from './RecommendedSection';
import NewsCardsGrid from './NewsCardsGrid';
import NewsList from './NewsList';
import Sidebar from './Sidebar';
import ArticleModal from './ArticleModal';
import Footer from './Footer';
import AboutSection from './AboutSection';
import Toast from './Toast';

import { useTheme } from '@/hooks/useTheme';
import { useReadingProgress } from '@/hooks/useReadingProgress';
import { useReadingHistory } from '@/hooks/useReadingHistory';
import { useNews } from '@/hooks/useNews';
import { useLiveTicker } from '@/hooks/useLiveTicker';
import { useToast } from '@/hooks/useToast';

export default function HomeClient() {
  const { theme, toggleTheme } = useTheme();
  const { progress, scrolled } = useReadingProgress();
  const { toast, showToast } = useToast();
  const { trackRead, topCategory } = useReadingHistory();
  const {
    category,
    articles,
    isDemo,
    isLoading,
    needsSetup,
    lastUpdated,
    changeCategory,
    refresh,
    saveApiKey,
  } = useNews({ onToast: showToast });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState(null);

  const tickerSeed = useMemo(
    () => articles.slice(0, 8).map((a) => ({ cat: a.cat, text: a.title, _key: a.id })),
    [articles]
  );
  const tickerItems = useLiveTicker(tickerSeed);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    return articles.filter(
      (a) => a.title.toLowerCase().includes(q) || (a.summary || '').toLowerCase().includes(q)
    );
  }, [searchQuery, articles]);

  const isSearching = searchResults !== null;
  const bentoArticles = isSearching ? (searchResults.length >= 5 ? searchResults : articles) : articles;
  const listArticles = isSearching ? searchResults : articles;

  const openArticle = useCallback(
    (article) => {
      setActiveArticle(article);
      trackRead(article.cat);
    },
    [trackRead]
  );
  const closeArticle = useCallback(() => setActiveArticle(null), []);

  const handleCategoryChange = useCallback(
    (cat) => {
      setSearchQuery('');
      changeCategory(cat);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [changeCategory]
  );

  const handleSearchTag = useCallback((tag) => {
    setSearchQuery(tag);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePremiumClick = useCallback(() => {
    showToast('⭐ Premium coming soon!', 'var(--gold)');
  }, [showToast]);

  const statusLabel = isLoading
    ? 'Fetching live news…'
    : needsSetup
    ? 'Demo mode active'
    : lastUpdated
    ? `Updated ${lastUpdated.toLocaleTimeString()}`
    : 'Initializing...';

  const articleCountLabel = needsSetup
    ? 'Demo mode'
    : `${articles.length} ${isDemo ? 'demo' : 'live'} articles`;

  const mastheadCountLabel = needsSetup ? `${articles.length} Demo Articles` : `${articles.length} Articles`;

  return (
    <>
      <ReadingProgress progress={progress} />

      <Navbar
        scrolled={scrolled}
        category={category}
        onCategoryChange={handleCategoryChange}
        onSearch={setSearchQuery}
        theme={theme}
        onToggleTheme={toggleTheme}
        onPremiumClick={handlePremiumClick}
      />

      <LiveTicker items={tickerItems} />

      <LeaderboardAd />

      <Masthead articleCountLabel={mastheadCountLabel} />

      <StatusBar
        statusLabel={statusLabel}
        articleCountLabel={articleCountLabel}
        isLoading={isLoading}
        onRefresh={refresh}
      />

      <SetupBanner show={needsSetup} onSave={saveApiKey} />

      <div className="page-wrap">
        <main id="main-col">
          <div className="sec-hd">
            <span className="sec-title">Top Stories</span>
            <div className="sec-line" />
            <span className="sec-badge">{isLoading ? 'Loading…' : `${articles.length} stories`}</span>
          </div>
          <BentoGrid articles={bentoArticles} isLoading={isLoading} onOpen={openArticle} />

          <RecommendedSection topCategory={topCategory} articles={articles} onOpen={openArticle} />

          <SmartAd variant="infeed" />

          <NewsCardsGrid
            articles={listArticles}
            isLoading={isLoading}
            onOpen={openArticle}
            badgeLabel={isLoading ? 'Loading…' : `${listArticles.length} articles`}
          />

          <SmartAd variant="mpu" style={{ maxWidth: 336, margin: '0 auto 32px' }} />

          <NewsList articles={listArticles} onOpen={openArticle} />
        </main>

        <Sidebar
          articles={articles}
          onOpen={openArticle}
          onCategoryChange={handleCategoryChange}
          onSearchTag={handleSearchTag}
          onPremiumClick={handlePremiumClick}
          onToast={showToast}
        />
      </div>

      <AboutSection />

      <Footer onCategoryChange={handleCategoryChange} />

      <ArticleModal article={activeArticle} onClose={closeArticle} />

      <Toast toast={toast} />
    </>
  );
}
