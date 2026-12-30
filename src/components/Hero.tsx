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
    <section id="top" className="relative pt-10 pb-14 md:pt-14 md:pb-20 overflow-x-clip">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Main asymmetric split hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Line-by-line cinematic mask reveal headline */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              className="text-xs sm:text-sm font-medium text-[#635B54] tracking-wide mb-5 animate-hero-enter"
              style={{animationDelay: '180ms'}}
            >
              <span>{STUDIO_CONFIG.brandName}</span>
              <span aria-hidden="true" className="mx-2 text-[#B7A9C5]">
                ·
              </span>
              <span>AI &amp; Digital Studio</span>
            </p>

            <h1 className="text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.09] tracking-tight text-[#25232A] text-balance">
              <span className="block overflow-hidden pb-1">
                <span className="animate-line-rise" style={{animationDelay: '240ms'}}>
                  {t('Сиздин идеяңыз —')}
                </span>
              </span>
              <span className="block overflow-hidden pb-1.5">
                <span
                  className="animate-line-rise font-editorial italic font-normal text-[#5E544E]"
                  style={{animationDelay: '380ms'}}
                >
                  {t('биздин санариптик чечим')}
                </span>
              </span>
            </h1>

            <p
              className="mt-6 text-base sm:text-lg leading-relaxed text-[#635B54] max-w-[52ch] animate-hero-enter"
              style={{animationDelay: '520ms'}}
            >
              {t('Бизнесиңиз үчүн заманбап сайттарды, веб-тиркемелерди жана онлайн-системаларды иштеп чыгабыз.')}
            </p>

            <div
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-5 animate-hero-enter"
              style={{animationDelay: '640ms'}}
            >
              <button
                type="button"
                onClick={onDiscussClick}
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm sm:text-base font-medium text-[#F5F1EB] bg-[#25232A] rounded-full hover:bg-[#3A3642] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#25232A]/16 active:translate-y-0 active:scale-[0.98] whitespace-nowrap cursor-pointer min-h-[48px] card-sheen"
              >
                <span>{t('Долбоорду талкуулоо')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-[#25232A] border border-[#B7AAA0] rounded-full hover:border-[#25232A] hover:bg-[#FFFFFF]/80 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap min-h-[48px]"
              >
                <span>{t('Иштерибизди көрүү')}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </div>

            <p
              className="mt-7 text-xs sm:text-sm text-[#635B54] animate-hero-enter"
              style={{animationDelay: '740ms'}}
            >
              {t('Идеяңызды заманбап санариптик чечимге айландырабыз')}
              <span aria-hidden="true" className="mx-2 text-[#B7AAA0]">
                ·
              </span>
              {t(STUDIO_CONFIG.location)}
            </p>
          </div>

          {/* Right column: Warm architectural studio stage with subtle lighting & multi-plane depth */}
          <div
            className="lg:col-span-6 relative flex items-center animate-hero-enter"
            style={{animationDelay: '300ms'}}
          >
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full h-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] rounded-[28px] bg-[#E8DFD3] p-4 sm:p-6 overflow-hidden border border-[#B7AAA0]/35 flex items-end justify-end"
            >
              {/* Soft scroll-linked warm ivory architectural arch */}
              <div
                aria-hidden="true"
                className="absolute left-6 sm:left-10 bottom-0 w-[56%] h-[86%] rounded-t-full bg-[#F5F1EB]/75 border-x border-t border-[#FFFFFF]/65 pointer-events-none transition-transform duration-200 ease-out"
                style={{
                  transform: `translate3d(${parallax.x * -4}px, ${scrollDrift * 0.55}px, 0)`,
                }}
              />

              {/* Subtle drifting warm champagne ambient light */}
              <div
                aria-hidden="true"
                className="absolute -top-14 -right-14 w-64 h-64 rounded-full bg-[#D8C8B5]/45 pointer-events-none animate-aura-drift"
              />

              {/* Interactive soft editorial studio spotlight following cursor */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                  parallax.active ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background: `radial-gradient(360px circle at ${parallax.lx}% ${parallax.ly}%, rgba(255,255,255,0.42), rgba(255,255,255,0) 70%)`,
                }}
              />

              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#25232A]/10 to-transparent pointer-events-none"
              />

              {/* Signature decorative 3D brand avatar (subtle floating + non-distorted parallax) */}
              <div
                className="absolute left-0 sm:left-2 bottom-0 w-[52%] sm:w-[49%] max-w-[275px] h-[92%] sm:h-[94%] z-20 pointer-events-none flex items-end justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(${parallax.x * -9}px, ${parallax.y * -5 - scrollDrift * 0.25}px, 0)`,
                }}
              >
                <div className="w-full h-full flex items-end justify-center animate-float-doll">
                  <SafeImage
                    src={STUDIO_IMAGES.avatarWhiteSuit}
                    alt={t('ELGIZA студиясынын фирмалык 3D каарманы')}
                    fallbackTitle="ELGIZA"
                    fallbackTone="cream"
                    className="max-h-full w-auto object-contain object-bottom drop-shadow-[0_24px_30px_rgba(37,35,42,0.18)] select-none"
                  />
                </div>
              </div>

              {/* Modern laptop frame showcasing digital product interface */}
              <div
                className="relative z-10 w-[68%] sm:w-[64%] ml-auto mb-10 sm:mb-12 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(${parallax.x * 11}px, ${parallax.y * 7 + scrollDrift * 0.2}px, 0)`,
                }}
              >
                <div className="animate-float-gentle">
                  <div className="rounded-t-[14px] bg-[#25232A] p-2 sm:p-2.5 shadow-2xl shadow-[#25232A]/20 border border-white/10">
                    {/* Minimal browser chrome */}
                    <div className="flex items-center justify-between px-1.5 pb-1.5">
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D8C8B5]/70" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B7A9C5]/75" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#F5F1EB]/40" />
                      </div>
                      <span className="text-[10px] text-[#F5F1EB]/60 tracking-wide truncate max-w-[140px]">
                        elgiza.studio
                      </span>
                    </div>

                    {/* Screen content */}
                    <div className="rounded-[8px] bg-[#FFFFFF] overflow-hidden border border-white/10">
                      <div className="aspect-[16/10] w-full relative">
                        <SafeImage
                          src={STUDIO_IMAGES.auraDental}
                          alt={t('Ноутбук экранында заманбап веб-сайт үлгүсү')}
                          fallbackTitle={t('Веб-сайт үлгүсү')}
                          fallbackTone="cream"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#25232A]/85 via-[#25232A]/40 to-transparent px-3 py-2.5">
                          <p className="text-[11px] font-medium text-[#F5F1EB] leading-tight">
                            {t('Бизнес веб-сайттары')}
                          </p>
                          <p className="text-[10px] text-[#F5F1EB]/80 mt-0.5">
                            {t('Десктоп · Мобилдик адаптив')}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Laptop metallic base */}
                  <div className="h-2.5 sm:h-3 mx-[-5%] rounded-b-[10px] bg-gradient-to-b from-[#DDD5CA] to-[#B7AAA0] shadow-md" />
                </div>
              </div>

              {/* Floating minimal UI element 1 */}
              <div
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(${parallax.x * 16}px, ${parallax.y * 10}px, 0)`,
                }}
              >
                <div className="bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#B7AAA0]/35 rounded-[16px] px-3.5 py-2.5 shadow-lg shadow-[#25232A]/8 animate-float-delayed max-w-[190px]">
                  <div className="flex items-center gap-2 text-[#25232A]">
                    <MonitorSmartphone
                      className="w-4 h-4 text-[#635B54] shrink-0"
                      strokeWidth={1.75}
                    />
                    <span className="text-xs font-semibold whitespace-nowrap">{t('Адаптивдүү дизайн')}</span>
                  </div>
                  <p className="text-[11px] text-[#635B54] mt-0.5 leading-snug">
                    {t('Instagram & телефонго ыңгайлуу')}
                  </p>
                </div>
              </div>

              {/* Floating minimal UI element 2 */}
              <div
                className="absolute bottom-3.5 right-3 sm:bottom-5 sm:right-6 z-30 bg-[#25232A] text-[#F5F1EB] rounded-[14px] px-3 sm:px-3.5 py-2 shadow-lg shadow-[#25232A]/16 max-w-[calc(100%-1.5rem)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  transform: `translate3d(${parallax.x * 7}px, ${parallax.y * 5}px, 0)`,
                }}
              >
                <p className="text-[10px] sm:text-[11px] font-medium whitespace-nowrap truncate">
                  {t('Сайт · Интернет-дүкөн · Веб-тиркеме')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width business priorities strip with smooth animated count-up */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-[#B7AAA0]/35 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {FOCUS_DISTRIBUTION.map((item, idx) => {
            const numericTarget = parseInt(item.percent.replace(/\D/g, ''), 10);
            return (
              <Reveal key={item.percent} delayMs={idx * 110} className="flex items-baseline gap-4">
                <CountUp
                  target={numericTarget}
                  suffix="%"
                  durationMs={1000 + idx * 180}
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#25232A] tabular-nums shrink-0 min-w-[68px]"
                />
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-[#25232A] leading-snug">
                    {t(item.label)}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#635B54] mt-1 leading-relaxed">
                    {t(item.note)}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
