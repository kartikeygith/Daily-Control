'use client';

import { useState } from 'react';

/**
 * Renders the article's image when available, falling back to a large emoji
 * tile (matching the original site's placeholder behavior) if there is no
 * image or the image fails to load.
 */
export default function ArticleImage({ article, className, style, priority = false }) {
  const [errored, setErrored] = useState(false);

  if (!article.image || errored) {
    return (
      <div className={className} style={style} aria-hidden="true">
        {article.emoji}
      </div>
    );
  }

  return (
    // Third-party article images come from arbitrary, unpredictable hosts at
    // runtime, so a plain <img> (lazy-loaded) is used instead of next/image.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={article.image}
      alt={article.title}
      className={className}
      style={style}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setErrored(true)}
    />
  );
}
