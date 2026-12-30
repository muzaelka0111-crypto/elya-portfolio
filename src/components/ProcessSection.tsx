import {useLang} from '../i18n';
import {PROCESS_STEPS, STUDIO_IMAGES} from '../data/studio';
import {useScrollOffset} from '../hooks/useScrollParallax';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

export function ProcessSection() {
  const {t} = useLang();
  const archDrift = useScrollOffset(0.025, 22);

  return (
    <section id="process" className="bg-[#292438] text-[#F3F1F5] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="display-title">{t('Идеядан даяр санариптик продуктуга чейин')}</h2>
            </Reveal>

            <ol className="mt-12">
              {PROCESS_STEPS.map((item, idx) => (
                <li key={item.step}>
                  <Reveal delayMs={idx * 90}>
                    <div className="group relative grid grid-cols-[64px_1fr] gap-5 pb-10">
                      {idx < PROCESS_STEPS.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="timeline-line absolute left-[31px] top-16 bottom-0 w-px bg-gradient-to-b from-[#B8A8FF] to-[#B8A8FF]/20 shadow-[0_0_8px_#B8A8FF]"
                        />
                      )}
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B8A8FF]/60 font-editorial text-xl text-[#B8A8FF] transition-colors duration-500 group-hover:bg-[#B8A8FF] group-hover:text-[#171720]">
                        {item.step}
                      </span>
                      <div className="pt-2">
                        <h3 className="font-editorial text-2xl font-medium leading-tight">
                          {t(item.title)}
                        </h3>
                        <p className="mt-2 text-base text-[#BFC4D2] leading-relaxed max-w-[52ch]">
                          {t(item.text)}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Warm champagne & ivory editorial arch integrating the cream-coat 3D avatar */}
          <Reveal direction="scale" delayMs={160} className="lg:col-span-5 flex flex-col lg:sticky lg:top-24 lg:self-start">
            <div className="group relative h-[520px] sm:h-[620px] rounded-[32px] overflow-hidden border border-[#B8A8FF]/35 bg-[#F3F1F5] text-[#171720] flex flex-col justify-end">
              <div
                aria-hidden="true"
                className="absolute top-10 left-[12%] w-[76%] aspect-square rounded-full border-[10px] border-[#BFC4D2]/70 pointer-events-none transition-transform duration-200 ease-out"
                style={{transform: `translate3d(0, ${archDrift - 10}px, 0)`}}
              />
              <div className="relative z-10 flex-1 flex items-end justify-center pt-6 px-4 animate-float-doll">
                <SafeImage
                  src={STUDIO_IMAGES.avatarCreamCoat}
                  alt={t('ELGIZA студиясынын крем пальтолуу 3D каарманы')}
                  fallbackTitle={t('ELGIZA визуалдык стили')}
                  fallbackTone="cream"
                  className="max-h-[360px] sm:max-h-[470px] w-auto object-contain object-bottom drop-shadow-[0_22px_30px_rgba(37,35,42,0.18)] transition-transform duration-700 ease-out group-hover:scale-[1.03] select-none"
                />
              </div>
              <div className="relative z-20 bg-[#171720] px-6 py-5 border-t border-white/10">
                <p className="text-xs text-[#B8A8FF]">{t('Фирмалык визуалдык стиль')}</p>
                <p className="mt-1 text-sm font-medium text-[#F3F1F5] leading-snug">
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
