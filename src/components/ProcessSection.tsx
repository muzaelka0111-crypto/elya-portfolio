import {Sparkles} from 'lucide-react';
import {useLang} from '../i18n';
import {PROCESS_STEPS} from '../data/studio';
import {Reveal} from './Reveal';
import {ServiceVideo} from './ServiceVideo';

export function ProcessSection() {
  const {t} = useLang();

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

          {/* Right: compact glass card with the hologram character */}
          <Reveal direction="scale" delayMs={160} className="lg:col-span-5 flex flex-col lg:sticky lg:top-24 lg:self-start">
            <div className="glass w-full max-w-[310px] mx-auto rounded-[28px] p-2.5 transition-transform duration-500 hover:-translate-y-1">
              {/* The footage has a black backdrop: "lighten" lifts it to the card's graphite */}
              <div className="rounded-[20px] overflow-hidden bg-[#171720]">
                <ServiceVideo name="process" blend={false} className="w-[212px] mx-auto" videoClassName="mix-blend-lighten" />
              </div>
              <div className="px-3 pt-4 pb-2">
                <p className="text-xs text-[#B8A8FF]">{t('Фирмалык визуалдык стиль')}</p>
                <p className="mt-2 text-sm text-[#F3F1F5] leading-relaxed">
                  {t('3D-каармандар — биздин студиянын таанымал визуалдык белгиси. Негизги багытыбыз — бизнесиңиз үчүн заманбап сайттарды жана веб-системаларды иштеп чыгуу.')}
                </p>
                {/* An optional extra, deliberately quieter than the main offer */}
                <p className="mt-3 flex gap-2 rounded-2xl border border-[#B8A8FF]/40 px-3 py-2.5 text-xs leading-relaxed text-[#BFC4D2]">
                  <Sparkles aria-hidden="true" className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#C7A879]" />
                  <span>{t('Кааласаңыз, сиздин брендиңизге ылайык жеке 3D-аватарды да даярдап бере алабыз.')}</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
