import {useEffect, useState} from 'react';

export function useScrollOffset(factor = 0.08, maxPx = 36): number {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const raw = window.scrollY * factor;
        setOffset(Math.max(-maxPx, Math.min(maxPx, raw)));
        rafId = 0;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [factor, maxPx]);

  return offset;
}
