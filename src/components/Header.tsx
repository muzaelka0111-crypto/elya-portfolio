import {useLang} from '../i18n';
import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {STUDIO_CONFIG} from '../data/studio';

interface HeaderProps {
  onDiscussClick: () => void;
}

const NAV_LINKS = [
  {href: '#services', label: 'Кызматтар'},
  {href: '#portfolio', label: 'Долбоорлор'},
  {href: '#process', label: 'Процесс'},
  {href: '#contact', label: 'Байланыш'},
];

export function Header({onDiscussClick}: HeaderProps) {
  const {t, lang, setLang} = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(Math.max(scrollTop / docHeight, 0), 1));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, {passive: true});
    window.addEventListener('resize', updateProgress, {passive: true});
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMenuOpen(false);
    onDiscussClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#171720]/85 backdrop-blur-md border-b border-[#B8A8FF]/20 text-[#F3F1F5]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          className="font-editorial text-lg font-semibold tracking-[0.18em] text-[#F3F1F5] whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          {STUDIO_CONFIG.brandName}
        </a>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label={t('Негизги навигация')}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F3F1F5]/70"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#B8A8FF] transition-colors duration-200 link-editorial"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + compact mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            role="group"
            aria-label={t('Тилди тандоо')}
            className="inline-flex items-center gap-0.5 p-0.5 rounded-full border border-[#B8A8FF]/45"
          >
            {(['ky', 'ru'] as const).map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`min-w-[38px] min-h-[34px] rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  lang === code
                    ? 'bg-[#B8A8FF] text-[#171720]'
                    : 'text-[#F3F1F5]/70 hover:text-[#F3F1F5]'
                }`}
              >
                {code === 'ky' ? 'KG' : 'RU'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#171720] bg-[#B8A8FF] rounded-full hover:bg-[#F3F1F5] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#292438]/15 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t('Талкуулоо')}
          </button>

          <button
            type="button"
            aria-label={t(menuOpen ? 'Менюну жабуу' : 'Менюну ачуу')}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#F3F1F5] hover:bg-[#F3F1F5]/10 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle Muted Lavender scroll progress hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden pointer-events-none"
      >
        <div
          className="h-full bg-[#5A4FA8] origin-left transition-transform duration-100 ease-out"
          style={{transform: `scaleX(${scrollProgress})`}}
        />
      </div>

      {/* Animated mobile navigation drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#B8A8FF]/30 bg-[#171720] px-5 py-5 animate-device-swap">
          <nav className="flex flex-col gap-1" aria-label={t('Мобилдик навигация')}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 px-2 text-base font-medium text-[#F3F1F5] border-b border-[#B8A8FF]/25 last:border-b-0"
              >
                {t(link.label)}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={handleCtaClick}
            className="mt-4 w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#171720] bg-[#B8A8FF] rounded-full hover:bg-[#F3F1F5] transition-colors cursor-pointer"
          >
            {t('Долбоорду талкуулоо')}
          </button>
        </div>
      )}
    </header>
  );
}
