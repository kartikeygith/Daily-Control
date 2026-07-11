'use client';

export default function Toast({ toast }) {
  return (
    <div
      className={`toast${toast?.visible ? ' show' : ''}`}
      style={{ borderLeftColor: toast?.color || 'var(--accent)' }}
      role="status"
      aria-live="polite"
    >
      {toast?.message}
    </div>
  );
}
