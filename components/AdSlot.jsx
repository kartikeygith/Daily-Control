'use client';

/**
 * A single reusable placeholder for the site's various ad units. `variant`
 * controls sizing/label to match each of the original page's ad slots.
 */
const VARIANTS = {
  leaderboard: { label: '728 × 90 — Google AdSense Leaderboard', sub: 'Above the Fold · High CTR Placement' },
  infeed: { label: 'In-Feed Smart Ad · Auto-Injected', sub: 'CLS-Safe · contains:layout size' },
  mpu: { label: '300 × 250 · MPU', sub: 'Mid-Content Placement' },
  sidebarMpu: { label: '300 × 250', sub: 'MPU · Sticky Scroll' },
  sidebarHalfPage: { label: '300 × 600', sub: 'Half Page Unit' },
  articleTop: { label: '728 × 90 · In-Article · High Viewability', sub: null },
  articleMid: { label: '300 × 250 · MPU · Mid-Article', sub: null },
};

export function LeaderboardAd() {
  const v = VARIANTS.leaderboard;
  return (
    <div className="ad-leaderboard" aria-hidden="true">
      <div className="ad-lb-inner">
        <span className="ad-chip">Advertisement</span>
        <span>{v.label}</span>
        <span style={{ fontSize: '.52rem', opacity: 0.5 }}>{v.sub}</span>
      </div>
    </div>
  );
}

export function SmartAd({ variant = 'infeed', style }) {
  const v = VARIANTS[variant];
  const isMpu = variant === 'mpu';
  return (
    <div className={`smart-ad${isMpu ? ' smart-ad-mpu' : ''}`} style={style} aria-hidden="true">
      <div className="smart-ad-inner">
        <span className="ad-tag">Advertisement</span>
        <span>{v.label}</span>
        {v.sub && <span style={{ fontSize: '.52rem', opacity: 0.5 }}>{v.sub}</span>}
      </div>
    </div>
  );
}

export function SidebarAd({ size = 'mpu' }) {
  const isHalfPage = size === 'halfPage';
  const v = isHalfPage ? VARIANTS.sidebarHalfPage : VARIANTS.sidebarMpu;
  return (
    <div className="ad-mpu" aria-hidden="true">
      <div className="ad-mpu-box" style={isHalfPage ? { height: 580 } : undefined}>
        <span className="ad-chip">Ad</span>
        <span style={{ fontSize: '.62rem' }}>{v.label}</span>
        <span style={{ fontSize: '.54rem', opacity: 0.5 }}>{v.sub}</span>
      </div>
      <span>{isHalfPage ? 'AdSense Half Page' : 'AdSense Medium Rectangle'}</span>
    </div>
  );
}

export function InjectedAd({ variant = 'articleTop' }) {
  const v = VARIANTS[variant];
  return (
    <div className="article-injected-ad" aria-hidden="true">
      <span className="ad-tag">Ad</span>
      <span>{v.label}</span>
    </div>
  );
}
