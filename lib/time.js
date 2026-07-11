/** Formats a date/ISO-string into a relative "time ago" label. */
export function timeAgo(dateInput) {
  if (!dateInput) return 'just now';
  const seconds = (Date.now() - new Date(dateInput).getTime()) / 1000;
  if (Number.isNaN(seconds)) return 'just now';
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

/** Formats the current date/time for the masthead meta line. */
export function formatMastheadDate(date) {
  const dateStr = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });
  return `${dateStr}  ${timeStr}`;
}
