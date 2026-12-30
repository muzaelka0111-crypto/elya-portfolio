import {useEffect, useState} from 'react';
import {STUDIO_CONFIG} from '../data/studio';

export function IntroOverlay() {
  const [phase, setPhase] = useState<'visible' | 'leaving' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return 'done';
    try {
      if (sessionStorage.getItem('elgiza_intro_seen') === '1') return 'done';
    } catch {
      // Ignore storage access errors in restricted iframes
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    try {
      sessionStorage.setItem('elgiza_intro_seen', '1');
    } catch {
      // Ignore storage access errors
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase('leaving');
    }, 820);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, 1320);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F1EB] pointer-events-none transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Subtle warm ambient light bloom */}
      <div className="absolute w-80 h-80 rounded-full bg-[#D8C8B5]/35 blur-3xl animate-intro-bloom" />

      <div className="relative flex flex-col items-center">
        <div className="overflow-hidden px-4">
          <span className="block text-[clamp(1.9rem,5vw,3rem)] font-semibold tracking-[0.28em] text-[#25232A] pl-[0.28em] animate-intro-wordmark">
            {STUDIO_CONFIG.brandName}
          </span>
        </div>

        {/* Hairline expanding rule */}
        <div className="mt-4 w-32 h-[1px] bg-[#B7AAA0]/35 overflow-hidden">
          <div className="h-full w-full bg-[#B7A9C5] origin-left animate-intro-rule" />
        </div>

        <span className="mt-3 text-[11px] tracking-[0.2em] text-[#635B54] pl-[0.2em] animate-intro-sub">
          AI &amp; Digital Studio
        </span>
      </div>
    </div>
  );
}
