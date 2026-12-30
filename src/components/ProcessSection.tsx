import {useLang} from '../i18n';
import {PROCESS_STEPS, STUDIO_IMAGES} from '../data/studio';
import {useScrollOffset} from '../hooks/useScrollParallax';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function ProcessSection() {
  const {t} = useLang();
  const archDrift = useScrollOffset(0.025, 22);

  return (
    <section id="process" className="py-16 md:py-24 border-t border-[#B7AAA0]/30">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: 4-step clean editorial process */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal>
              <p className="text-xs sm:text-sm font-medium text-[#635B54] mb-3">
                {t('Иш процесси · Тактык жана эстетика')}
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-tight leading-[1.12] text-[#25232A] text-balance">
                {t('Идеядан даяр санариптик продуктуга чейин')}
              </h2>
            </Reveal>

            <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {PROCESS_STEPS.map((item, idx) => (
                <Reveal key={item.step} delayMs={idx * 100} direction="up">
                  <li className="pt-5 border-t border-[#B7AAA0]/45 flex flex-col h-full transition-transform duration-300 hover:-translate-y-0.5">
                    <span className="text-xs font-semibold tabular-nums text-[#7B6E87] tracking-wider">
                      {item.step}.
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-[#25232A]">{t(item.title)}</h3>
                    <p className="mt-2 text-sm text-[#635B54] leading-relaxed">{t(item.text)}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* Right: Warm champagne & ivory editorial arch integrating the cream-coat 3D avatar */}
          <Reveal direction="scale" delayMs={160} className="lg:col-span-5 flex flex-col">
            <div className="group relative h-full min-h-[400px] sm:min-h-[460px] rounded-[28px] overflow-hidden border border-[#B7AAA0]/35 bg-[#E6DACB] flex flex-col justify-end">
              <div
                aria-hidden="true"
                className="absolute top-8 left-1/2 -translate-x-1/2 w-[76%] h-[78%] rounded-t-full bg-[#F5F1EB] border border-[#FFFFFF]/80 pointer-events-none transition-transform duration-200 ease-out"
                style={{transform: `translate3d(-50%, ${archDrift - 10}px, 0)`}}
              />
              <div className="relative z-10 flex-1 flex items-end justify-center pt-6 px-4 animate-float-doll">
                <SafeImage
                  src={STUDIO_IMAGES.avatarCreamCoat}
                  alt={t('ELGIZA студиясынын крем пальтолуу 3D каарманы')}
                  fallbackTitle={t('ELGIZA визуалдык стили')}
                  fallbackTone="cream"
                  className="max-h-[380px] sm:max-h-[420px] w-auto object-contain object-bottom drop-shadow-[0_22px_30px_rgba(37,35,42,0.18)] transition-transform duration-700 ease-out group-hover:scale-[1.03] select-none"
                />
              </div>
              <div className="relative z-20 bg-[#25232A] px-6 py-5 border-t border-white/10">
                <p className="text-xs text-[#D8C8B5]">{t('Фирмалык визуалдык стиль')}</p>
                <p className="mt-1 text-sm font-medium text-[#F5F1EB] leading-snug">
                  {t('3D-каармандар — биздин студиянын таанымал декоративдик белгиси. Негизги продуктубуз — сиздин бизнесиңиз үчүн иштей турган сайттар жана веб-системалар.')}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
