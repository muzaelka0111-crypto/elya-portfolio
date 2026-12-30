import {useLang} from '../i18n';
import {ArrowUpRight} from 'lucide-react';
import {PORTFOLIO_PROJECTS, STUDIO_CONFIG} from '../data/studio';

export function Footer() {
  const {t} = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#171720] text-[#F3F1F5]/75 border-t border-[#B8A8FF]/15 py-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <a
            href="#top"
            className="text-base font-bold tracking-[0.14em] text-[#F3F1F5]"
          >
            {STUDIO_CONFIG.brandName}
          </a>
          <p className="mt-1 text-xs text-[#F3F1F5]/60">
            {t('Идеяңызды заманбап санариптик чечимге айландырабыз')}
          </p>
        </div>

        <nav aria-label={t('Төмөнкү навигация')} className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
          <a href="#services" className="hover:text-[#F3F1F5] transition-colors link-editorial">
            {t('Кызматтар')}
          </a>
          <a href="#portfolio" className="hover:text-[#F3F1F5] transition-colors link-editorial">
            {t('Долбоорлор')}
          </a>
          <a href="#process" className="hover:text-[#F3F1F5] transition-colors link-editorial">
            {t('Процесс')}
          </a>
          {PORTFOLIO_PROJECTS.filter((p) => p.liveUrl).map((p) => (
            <a
              key={p.id}
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 hover:text-[#F3F1F5] transition-colors link-editorial"
            >
              <span>{p.title}</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </nav>

        <p className="text-xs text-[#F3F1F5]/55 tabular-nums">
          © {year} {STUDIO_CONFIG.brandName}
        </p>
      </div>
    </footer>
  );
}
