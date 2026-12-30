import {useEffect, useRef, useState, type ReactNode} from 'react';

type RevealDirection = 'up' | 'left' | 'right' | 'scale';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  className?: string;
}

const HIDDEN_CLASS: Record<RevealDirection, string> = {
  up: 'reveal-hidden-up',
  left: 'reveal-hidden-left',
  right: 'reveal-hidden-right',
  scale: 'reveal-hidden-scale',
};

export function Reveal({
  children,
  direction = 'up',
  delayMs = 0,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {threshold: 0.12, rootMargin: '0px 0px -40px 0px'}
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{transitionDelay: visible ? `${delayMs}ms` : '0ms'}}
      className={`reveal-item ${visible ? 'reveal-visible' : HIDDEN_CLASS[direction]} ${className}`}
    >
      {children}
    </div>
  );
}
