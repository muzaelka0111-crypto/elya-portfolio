import {useLang} from '../i18n';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, STUDIO_IMAGES, type ServiceId} from '../data/studio';
import {Reveal} from './Reveal';
import {ServiceVideo} from './ServiceVideo';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const {t} = useLang();
  return (
    <section id="services" className="sheet bg-[#F3F1F5] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
          <h2 className="display-title lg:col-span-7">{t('Биз эмне жасайбыз?')}</h2>
          <p className="lg:col-span-5 text-base text-[#55536A] leading-relaxed">
            {t('Биздин негизги ишибиз — бизнес үчүн натыйжалуу сайттар, онлайн-дүкөндөр жана веб-тиркемелер. AI жана 3D визуал болсо брендиңизди айырмалап турган кошумча күч.')}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {SERVICES.map((service, idx) => {
            const dark = service.id === 'websites';
            const wide = service.id === 'ai_automation';
            const span = dark ? 'lg:col-span-7 lg:row-span-2' : wide ? 'lg:col-span-12' : 'lg:col-span-5';
            const video = dark ? 'laptop' : wide ? 'tablet' : null;
            return (
              <Reveal key={service.id} delayMs={idx * 80} className={`${span} flex`}>
                <article
                  className={`w-full rounded-[28px] p-6 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#292438]/15 ${
                    dark ? 'bg-[#292438] text-[#F3F1F5]' : 'bg-white text-[#171720] border border-[#BFC4D2]/60'
                  } ${wide ? 'lg:flex-row lg:items-center' : ''}`}
                >
                  <div className={wide ? 'lg:max-w-[46%]' : ''}>
                    <p className={`text-sm ${dark ? 'text-[#B8A8FF]' : 'text-[#5A4FA8]'}`}>{t(service.shortTag)}</p>
                    <h3
                      className={`mt-3 font-editorial font-medium tracking-tight leading-[1.12] ${
                        dark ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {t(service.title)}
                    </h3>
                    <p className={`mt-4 leading-relaxed max-w-[52ch] ${dark ? 'text-[#BFC4D2] text-base sm:text-lg' : 'text-[#55536A] text-sm sm:text-base'}`}>
                      {t(service.description)}
                    </p>
                  </div>
                  {/* 'contents' lets the wide card lay these out directly in its own row */}
                  <div className={dark ? 'flex flex-col sm:flex-row sm:items-end sm:justify-between gap-7' : 'contents'}>
                    <div className="flex flex-col items-start gap-6">
                      <ul className="space-y-2 text-sm">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check className={`w-4 h-4 shrink-0 mt-0.5 ${dark ? 'text-[#B8A8FF]' : 'text-[#5A4FA8]'}`} strokeWidth={2.2} />
                            <span>{t(item)}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className={`inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer ${
                          dark ? 'bg-[#B8A8FF] text-[#171720] hover:bg-[#F3F1F5]' : 'bg-[#292438] text-[#F3F1F5] hover:bg-[#3B3552]'
                        }`}
                      >
                        <span>{t('Буйрутма берүү')}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                    {video && <ServiceVideo name={video} className="w-[200px] sm:w-[220px] lg:w-[230px] self-center sm:self-auto" />}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Inline editorial lead-generation banner with warm neutral backdrop */}
        <Reveal delayMs={120} direction="scale" className="mt-12 md:mt-16">
          <div className="group relative rounded-[26px] bg-[#E6E4EC] border border-[#B8A8FF]/35 px-6 py-7 sm:px-10 sm:py-8 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 transition-transform duration-300 hover:-translate-y-0.5">
            <div className="relative z-10 max-w-[540px]">
              <h3 className="font-editorial text-2xl sm:text-3xl font-medium leading-[1.15] text-[#292438]">
                {t('Бизнесиңиз үчүн сайт керекпи?')}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#45435A]">
                {t('Идеяңызды кыскача айтып бериңиз — сизге ылайыктуу түзүлүштү жана сунушту даярдайбыз.')}
              </p>
              <button
                type="button"
                onClick={() => onSelectService('websites')}
                className="group/btn mt-5 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#292438] text-[#F3F1F5] text-sm font-medium hover:bg-[#3B3552] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px] card-sheen"
              >
                <span>{t('Консультация алуу')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
            </div>

            <div className="relative z-10 md:absolute md:right-8 md:bottom-0 w-44 sm:w-52 md:w-56 self-center md:self-auto pointer-events-none">
              <SafeImage
                src={STUDIO_IMAGES.avatarPortrait}
                alt={t('ELGIZA студиясынын 3D каарманы')}
                fallbackTitle="ELGIZA"
                fallbackTone="blush"
                className="w-full h-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(37,35,42,0.16)] transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:-translate-y-1 select-none"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
