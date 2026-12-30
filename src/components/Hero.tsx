import {useLang} from '../i18n';
import {useState, type MouseEvent} from 'react';
import {ArrowDownRight, ArrowUpRight, MonitorSmartphone} from 'lucide-react';
import {FOCUS_DISTRIBUTION, STUDIO_CONFIG, STUDIO_IMAGES} from '../data/studio';
import {useScrollOffset} from '../hooks/useScrollParallax';
import {CountUp} from './CountUp';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface HeroProps {
  onDiscussClick: () => void;
}

export function Hero({onDiscussClick}: HeroProps) {
  const {t} = useLang();
  const [parallax, setParallax] = useState({x: 0, y: 0, lx: 50, ly: 45, active: false});
  const scrollDrift = useScrollOffset(0.06, 28);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    const relX = px / 100 - 0.5;
    const relY = py / 100 - 0.5;
    setParallax({x: relX * 2, y: relY * 2, lx: px, ly: py, active: true});
  };

  const handleMouseLeave = () => {
    setParallax({x: 0, y: 0, lx: 50, ly: 45, active: false});
  };

  return (
    <section
      id="top"
      className="relative bg-[#29212D] text-[#F5F0E9] pt-10 md:pt-14 pb-24 overflow-hidden"
    >
      {/* Plum light and a slow champagne orbit behind the composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-12%] w-[820px] h-[820px] rounded-full animate-glow bg-[radial-gradient(closest-side,rgba(128,103,127,0.75),rgba(128,103,127,0))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-340px] left-[-260px] w-[640px] h-[640px] rounded-full border border-[#C4A77D]/15 animate-orbit"
      >
        <span className="absolute top-[88px] right-[92px] w-2 h-2 rounded-full bg-[#C4A77D]" />
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 relative z-10">
            <p
              className="text-sm font-medium tracking-wide text-[#C4A77D] mb-6 animate-hero-enter"
              style={{animationDelay: '80ms'}}
            >
              {STUDIO_CONFIG.brandName} — AI &amp; Digital Studio
            </p>

            <h1 className="font-editorial font-medium text-[clamp(2.4rem,5.5vw,5rem)] leading-[1.02] tracking-[-0.015em]">
              <span className="block overflow-hidden pb-2">
                <span className="animate-line-rise" style={{animationDelay: '140ms'}}>
                  {t('Сиздин идеяңыз —')}
                </span>
              </span>
              <span className="block overflow-hidden pb-3">
                <span
                  className="animate-line-rise italic text-[#C4A77D]"
                  style={{animationDelay: '300ms'}}
                >
                  {t('биздин санариптик чечим')}
                </span>
              </span>
            </h1>

            <p
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#F5F0E9]/78 max-w-[48ch] animate-hero-enter"
              style={{animationDelay: '460ms'}}
            >
              {t('Бизнесиңиз үчүн заманбап сайттарды, веб-тиркемелерди жана онлайн-системаларды иштеп чыгабыз.')}
            </p>

            <div
              className="mt-9 flex flex-col sm:flex-row gap-3.5 animate-hero-enter"
              style={{animationDelay: '580ms'}}
            >
              <button
                type="button"
                onClick={onDiscussClick}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C4A77D] text-[#191719] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5F0E9] active:scale-[0.98] cursor-pointer min-h-[52px] card-sheen"
              >
                <span>{t('Долбоорду талкуулоо')}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-[#F5F0E9]/30 font-medium transition-all duration-300 hover:border-[#C4A77D] hover:text-[#C4A77D] min-h-[52px]"
              >
                <span>{t('Иштерибизди көрүү')}</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>

            <p
              className="mt-8 text-sm text-[#F5F0E9]/60 animate-hero-enter"
              style={{animationDelay: '680ms'}}
            >
              {t(STUDIO_CONFIG.location)}
            </p>
          </div>

          {/* Gallery arch: brand character, laptop and layered depth */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-5 relative h-[470px] sm:h-[580px] lg:h-[640px] animate-hero-enter"
            style={{animationDelay: '220ms'}}
          >
            <div
              aria-hidden="true"
              className="arch absolute top-0 bottom-10 left-[6%] right-[4%] border border-[#C4A77D]/35 transition-transform duration-300 ease-out"
              style={{transform: `translate3d(${parallax.x * -10}px, ${scrollDrift * 0.6}px, 0)`}}
            />
            <div
              aria-hidden="true"
              className="arch absolute top-6 bottom-10 left-[11%] right-[9%] bg-gradient-to-b from-[#C4A77D] via-[#80677F] to-[#29212D] transition-transform duration-300 ease-out"
              style={{transform: `translate3d(${parallax.x * -5}px, ${scrollDrift * 0.35}px, 0)`}}
            />

            <div
              className="absolute left-[2%] bottom-6 h-[88%] z-10 pointer-events-none transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${parallax.x * -9}px, ${parallax.y * -5 - scrollDrift * 0.3}px, 0)`,
              }}
            >
              <div className="h-full animate-float-doll">
                <SafeImage
                  src={STUDIO_IMAGES.avatarWhiteSuit}
                  alt={t('ELGIZA студиясынын фирмалык 3D каарманы')}
                  fallbackTitle="ELGIZA"
                  className="h-full w-auto max-w-none drop-shadow-[0_30px_30px_rgba(25,23,25,0.55)] select-none"
                />
              </div>
            </div>

            <div
              className="absolute right-0 bottom-8 z-20 w-[62%] transition-transform duration-500 ease-out"
              style={{
                transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 9 + scrollDrift * 0.2}px, 0)`,
              }}
            >
              <div className="animate-float-gentle">
                <div className="rounded-t-[14px] bg-[#191719] p-2 border border-[#C4A77D]/30 shadow-2xl shadow-black/50">
                  <div className="relative aspect-[16/10] rounded-[8px] overflow-hidden">
                    <SafeImage
                      src={STUDIO_IMAGES.auraDental}
                      alt={t('Ноутбук экранында заманбап веб-сайт үлгүсү')}
                      fallbackTitle={t('Веб-сайт үлгүсү')}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="h-3 mx-[-6%] rounded-b-[12px] bg-gradient-to-b from-[#EADFD0] to-[#C4A77D]" />
              </div>
            </div>

            <div
              className="absolute top-[16%] right-0 z-30 transition-transform duration-500 ease-out"
              style={{transform: `translate3d(${parallax.x * 22}px, ${parallax.y * 14}px, 0)`}}
            >
              <div className="animate-float-delayed rounded-2xl border border-[#F5F0E9]/20 bg-[#191719]/70 backdrop-blur-md px-4 py-3 shadow-xl max-w-[190px]">
                <div className="flex items-center gap-2">
                  <MonitorSmartphone className="w-4 h-4 text-[#C4A77D] shrink-0" strokeWidth={1.6} />
                  <span className="text-xs font-semibold">{t('Адаптивдүү дизайн')}</span>
                </div>
                <p className="mt-1 text-[11px] leading-snug text-[#F5F0E9]/65">
                  {t('Instagram & телефонго ыңгайлуу')}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-7">
          {FOCUS_DISTRIBUTION.map((item, idx) => (
            <Reveal key={item.percent} delayMs={idx * 110} className="border-t border-[#C4A77D]/30 pt-5">
              <CountUp
                target={parseInt(item.percent, 10)}
                suffix="%"
                durationMs={1000 + idx * 180}
                className="block font-editorial text-5xl text-[#C4A77D] tabular-nums"
              />
              <h2 className="mt-2 text-base font-semibold">{t(item.label)}</h2>
              <p className="mt-1 text-sm text-[#F5F0E9]/60 leading-relaxed">{t(item.note)}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
