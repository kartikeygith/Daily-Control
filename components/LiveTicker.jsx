'use client';

export default function LiveTicker({ items }) {
  return (
    <div className="live-ticker">
      <div className="ticker-label">
        <div className="ticker-live-dot" aria-hidden="true" />
        Breaking
      </div>
      <div className="ticker-track">
        <div className="ticker-content" aria-live="off">
          {items.length === 0 ? (
            <span className="ticker-item">
              <span>LIVE</span> Loading breaking news...
            </span>
          ) : (
            items.map((item, i) => (
              <span className="ticker-item" key={item._key || item.id || i}>
                <span>{(item.cat || 'NEWS').toUpperCase()}</span>
                {item.text || item.title}
                <span className="ticker-sep">·</span>
              </span>
            ))
          )}
        </div>
      </div>
      <div className="ws-status">
        <div className="ws-dot" aria-hidden="true" />
        <span>CONNECTED</span>
      </div>
    </div>
  );
}
