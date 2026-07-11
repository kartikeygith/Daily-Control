'use client';

import { useCallback, useRef, useState } from 'react';

const DISPLAY_MS = 3500;

/** Simple single-slot toast queue matching the original UI's single visible toast. */
export function useToast() {
  const [toast, setToast] = useState(null); // { message, color, visible }
  const timerRef = useRef(null);

  const showToast = useCallback((message, color = 'var(--accent)') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, color, visible: true });
    timerRef.current = setTimeout(() => {
      setToast((prev) => (prev ? { ...prev, visible: false } : prev));
    }, DISPLAY_MS);
  }, []);

  return { toast, showToast };
}
