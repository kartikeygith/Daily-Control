'use client';

import { CATEGORIES } from '@/lib/constants';

export default function Footer({ onCategoryChange }) {
  const year = new Date().getFullYear();
  const sectionCats = CATEGORIES.filter((c) => c.key !== 'general');

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-name">
              Daily <span>Control</span>
            </div>
            <p className="footer-about">
              Premium news intelligence. Real-time stories from 40,000+ global sources, curated with editorial
              precision — 24 hours a day, 7 days a week.
            </p>
            <div className="footer-soc">
              <a className="soc-btn" href="#" aria-label="Daily Control on X">𝕏</a>
              <a className="soc-btn" href="#" aria-label="Daily Control on Facebook">f</a>
              <a className="soc-btn" href="#" aria-label="Daily Control on LinkedIn">in</a>
              <a className="soc-btn" href="#" aria-label="Daily Control on YouTube">▶</a>
            </div>
          </div>
          <div>
            <div className="footer-h">Sections</div>
            <div className="footer-links">
              {sectionCats.map((c) => (
                <button key={c.key} type="button" className="flink" onClick={() => onCategoryChange(c.key)}>
                  {c.label === 'Tech' ? 'Technology' : c.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-h">Company</div>
            <div className="footer-links">
              <a className="flink" href="#about">About Us</a>
              <a className="flink" href="#contact">Contact Us</a>
              <a className="flink" href="#privacy">Privacy Policy</a>
              <a className="flink" href="#disclaimer">Disclaimer</a>
              <span className="flink">Advertise</span>
              <span className="flink">Careers</span>
            </div>
          </div>
          <div>
            <div className="footer-h">Powered By</div>
            <div className="footer-links">
              <span className="flink" style={{ cursor: 'default', color: 'var(--text3)' }}>TheNewsAPI.com</span>
              <span className="flink" style={{ cursor: 'default', color: 'var(--text3)' }}>Next.js · Vercel</span>
              <span className="flink" style={{ cursor: 'default', color: 'var(--text3)' }}>PostgreSQL · Supabase</span>
              <span className="flink" style={{ cursor: 'default', color: 'var(--text3)' }}>Stripe Payments</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Daily Control. All rights reserved.</span>
          <div className="footer-comp">
            <a href="#privacy">Privacy</a>
            <a href="#disclaimer">Disclaimer</a>
            <a href="#contact">Contact</a>
            <span>Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
