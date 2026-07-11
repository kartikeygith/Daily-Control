'use client';

import { useState } from 'react';

export default function SetupBanner({ show, onSave }) {
  const [value, setValue] = useState('');

  const handleSubmit = () => {
    onSave(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div className="setup-wrap">
      <div className={`setup-banner${show ? ' show' : ''}`}>
        <h3>⚡ Activate Your Live Feed</h3>
        <p>
          Get your <strong>100% free API key</strong> from{' '}
          <a href="https://www.thenewsapi.com" target="_blank" rel="noreferrer" style={{ color: 'var(--cyan)' }}>
            TheNewsAPI.com
          </a>{' '}
          — sign up with email, no credit card. Then paste it below for real-time news from 40,000+ sources
          worldwide.
        </p>
        <div className="setup-row">
          <label htmlFor="apiKeyInput" className="sr-only">
            TheNewsAPI.com token
          </label>
          <input
            className="setup-inp"
            type="text"
            id="apiKeyInput"
            placeholder="Paste your TheNewsAPI.com token here..."
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button type="button" className="setup-go" onClick={handleSubmit}>
            Go Live →
          </button>
        </div>
        <p className="setup-note">
          Free tier: 100 req/day. Sign up → Dashboard → API Token at{' '}
          <a href="https://www.thenewsapi.com" target="_blank" rel="noreferrer">
            thenewsapi.com
          </a>
        </p>
      </div>
    </div>
  );
}
