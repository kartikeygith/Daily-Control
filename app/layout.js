import './globals.css';

export const metadata = {
  metadataBase: new URL('https://dailycontrol.news'),
  title: 'Daily Control – Premium News Intelligence',
  description:
    'Daily Control delivers real-time news across Tech, Business, Sports, and Entertainment. Premium news intelligence for 2025.',
  openGraph: {
    title: 'Daily Control – Premium News Intelligence',
    type: 'website',
    description:
      'Daily Control delivers real-time news across Tech, Business, Sports, and Entertainment. Premium news intelligence for 2025.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Daily Control – Premium News Intelligence',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsMediaOrganization',
  name: 'Daily Control',
  url: 'https://dailycontrol.news',
  logo: 'https://dailycontrol.news/logo.png',
  sameAs: ['https://twitter.com/dailycontrol'],
};

// Runs before hydration to apply the saved theme with zero flash-of-wrong-theme.
const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('dc2_theme');
    if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- this is the root App Router layout, so it applies to every route, not a single page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <a href="#main-col" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
