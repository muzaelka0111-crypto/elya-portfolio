import {useEffect, useState} from 'react';
import {STUDIO_CONFIG, STUDIO_IMAGES} from '../data/studio';
import {useLang} from '../i18n';
import {ChromeRing} from './ChromeRing';

const LEAVE_AT = 1500;
const DONE_AT = 2000;

export function IntroOverlay() {
  const {t} = useLang();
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
    if (phase !== 'visible') return;
    document.documentElement.setAttribute('data-intro', '');
    const timer = window.setTimeout(() => setPhase('leaving'), LEAVE_AT);
    const skip = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPhase('leaving');
    };
    window.addEventListener('keydown', skip);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', skip);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'leaving') return;
    try {
      sessionStorage.setItem('elgiza_intro_seen', '1');
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.removeAttribute('data-intro');
    const timer = window.setTimeout(() => setPhase('done'), DONE_AT - LEAVE_AT);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      onClick={() => setPhase('leaving')}
      className={`fixed inset-0 z-[60] overflow-hidden bg-[#171720] text-[#F3F1F5] transition-opacity duration-500 ${
        phase === 'leaving' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div aria-hidden="true" className="relative h-full flex flex-col items-center justify-center px-6">
        <div className="relative w-[250px] h-[250px] sm:w-[310px] sm:h-[310px]">
          <ChromeRing draw className="absolute inset-0 w-full h-full" />
          <div className="absolute inset-[22px] rounded-full overflow-hidden bg-[#292438] flex items-end justify-center">
            <img src={STUDIO_IMAGES.avatarLavender} alt="" className="h-[94%] w-auto max-w-none animate-intro-figure" />
          </div>
        </div>

        <div className="mt-7 overflow-hidden">
          <span className="block font-editorial text-3xl sm:text-4xl font-medium tracking-[0.34em] pl-[0.34em] animate-intro-wordmark">
            {STUDIO_CONFIG.brandName}
          </span>
        </div>
        <span className="mt-2 text-sm text-[#BFC4D2] animate-intro-sub">AI &amp; Digital Studio</span>
      </div>

      <button
        type="button"
        onClick={() => setPhase('leaving')}
        className="absolute bottom-6 right-6 min-h-[44px] px-5 rounded-full border border-[#F3F1F5]/30 text-sm font-medium hover:bg-[#F3F1F5] hover:text-[#292438] transition-colors cursor-pointer"
      >
        {t('Өткөрүп жиберүү')}
      </button>
    </div>
  );
}
