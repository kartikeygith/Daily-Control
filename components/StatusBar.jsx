'use client';

export default function StatusBar({ statusLabel, articleCountLabel, isLoading, onRefresh }) {
  return (
    <div className="status-bar">
      <div className="status-inner">
        <div className="status-info">
          <span className="live-badge">
            <div className="live-d" />
            LIVE
          </span>
          <span>{statusLabel}</span>
          <span>·</span>
          <span>{articleCountLabel}</span>
        </div>
        <button
          type="button"
          className={`ref-btn${isLoading ? ' refreshing' : ''}`}
          onClick={onRefresh}
          disabled={isLoading}
        >
          <span className="spin" aria-hidden="true">↻</span> Refresh Feed
        </button>
      </div>
    </div>
  );
}
