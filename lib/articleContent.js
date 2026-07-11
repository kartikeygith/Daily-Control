/** Builds the curated body paragraphs shown in the article modal. */
export function buildArticleParagraphs(article) {
  const summary = article.summary || 'No summary available for this article.';
  return [
    summary,
    `This story was curated by Daily Control from ${article.source}, one of thousands of trusted global publications in our real-time feed.`,
    "Our editorial team verifies factual consistency and presents headlines and summaries in Daily Control's distinctive voice — ensuring you get accurate, engaging news without the noise.",
    `For in-depth analysis and the complete original reporting, follow the link below to read the full story directly from ${article.source}.`,
    'Daily Control aggregates news from 40,000+ sources across 50+ countries, delivering what matters most to you — personalised by your reading history, updated in real time.',
    'Editorial note: This article was curated from third-party sources. Daily Control does not claim original reporting credit. All facts are attributed to the original publisher.',
  ];
}

/** Builds the simulated TL;DR bullet points for an article. */
export function buildTldrPoints(article) {
  const base = [
    `${article.catLabel} story from ${article.source}, published ${article.time}.`,
    `${(article.summary || '').substring(0, 120)}${(article.summary || '').length > 120 ? '…' : ''}`,
  ];
  if (article.cat === 'technology') base.push('Key implication: This may significantly impact the tech industry in coming months.');
  if (article.cat === 'business') base.push('Market relevance: Investors and analysts should monitor related developments closely.');
  if (article.cat === 'sports') base.push('Sports context: Follow the story for live updates and reactions from teams and officials.');
  base.push('Read the full report at the original source for complete details and context.');
  return base.filter(Boolean);
}
