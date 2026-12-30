import {useEffect, useState} from 'react';
import {STUDIO_CONFIG, STUDIO_IMAGES} from '../data/studio';
import {useLang} from '../i18n';

const LEAVE_AT = 2100;
const DONE_AT = 2700;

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
      className={`fixed inset-0 z-[60] overflow-hidden bg-[#29212D] text-[#F5F0E9] transition-opacity duration-500 ${
        phase === 'leaving' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute -inset-y-1/4 inset-x-0 mx-auto w-[46vw] bg-gradient-to-r from-transparent via-[#C4A77D]/25 to-transparent animate-light-sweep"
      />

      <div aria-hidden="true" className="relative h-full flex flex-col items-center justify-center px-6">
        <div className="arch relative w-[190px] h-[250px] sm:w-[230px] sm:h-[310px] border border-[#C4A77D]/45 flex items-end justify-center overflow-hidden">
          <img
            src={STUDIO_IMAGES.avatarWhiteSuit}
            alt=""
            className="h-[94%] w-auto max-w-none animate-intro-figure"
          />
        </div>

        <div className="mt-6 overflow-hidden">
          <span className="block text-3xl sm:text-4xl font-semibold tracking-[0.34em] pl-[0.34em] animate-intro-wordmark">
            {STUDIO_CONFIG.brandName}
          </span>
        </div>

        <div className="mt-3 overflow-hidden pb-1 text-center">
          <span
            className="animate-line-rise font-editorial italic text-xl sm:text-2xl text-[#C4A77D]"
            style={{animationDelay: '900ms'}}
          >
            {t('Сиздин идеяңыз —')} {t('биздин санариптик чечим')}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPhase('leaving')}
        className="absolute bottom-6 right-6 min-h-[44px] px-5 rounded-full border border-[#F5F0E9]/30 text-sm font-medium hover:bg-[#F5F0E9] hover:text-[#29212D] transition-colors cursor-pointer"
      >
        {t('Өткөрүп жиберүү')}
      </button>
    </div>
  );
}
