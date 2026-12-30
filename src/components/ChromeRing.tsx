import {useId} from 'react';

/** ELGIZA signature mark: a silver ring with a lavender glint. */
export function ChromeRing({className = '', draw = false}: {className?: string; draw?: boolean}) {
  const id = useId();
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F3F1F5" />
          <stop offset="0.3" stopColor="#BFC4D2" />
          <stop offset="0.52" stopColor="#4A4660" />
          <stop offset="0.74" stopColor="#B8A8FF" />
          <stop offset="1" stopColor="#BFC4D2" />
        </linearGradient>
      </defs>
      <circle
        cx="200"
        cy="200"
        r="186"
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="14"
        pathLength={1000}
        className={draw ? 'animate-ring-draw' : undefined}
      />
      <circle cx="200" cy="200" r="197" fill="none" stroke="#BFC4D2" strokeOpacity="0.25" />
      <circle cx="68" cy="68" r="5" fill="#C7A879" />
    </svg>
  );
}
