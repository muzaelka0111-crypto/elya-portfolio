import {useLang} from '../i18n';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, STUDIO_IMAGES, type ServiceId} from '../data/studio';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const {t} = useLang();
  return (
    <section id="services" className="sheet bg-[#F5F0E9] py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
          <h2 className="display-title lg:col-span-7">{t('Биз эмне жасайбыз?')}</h2>
          <p className="lg:col-span-5 text-base text-[#655A68] leading-relaxed">
            {t('Биздин негизги ишибиз — бизнес үчүн натыйжалуу сайттар, онлайн-дүкөндөр жана веб-тиркемелер. AI жана 3D визуал болсо брендиңизди айырмалап турган кошумча күч.')}
          </p>
        </Reveal>

        <div className="border-b border-[#29212D]/15">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id} delayMs={idx * 70}>
              <article className="group relative isolate grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 border-t border-[#29212D]/15 py-9 md:py-11 lg:px-6 transition-colors duration-500 hover:text-[#F5F0E9]">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 hidden lg:block bg-[#29212D] rounded-[28px] origin-bottom scale-y-0 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100 group-hover:opacity-100"
                />
                <div className="lg:col-span-4">
                  <h3 className="font-editorial font-semibold text-3xl md:text-4xl leading-[1.05]">
                    {t(service.title)}
                  </h3>
                  <p className="mt-3 text-sm text-[#80677F] group-hover:text-[#C4A77D] transition-colors">
                    {t(service.shortTag)}
                  </p>
                </div>
                <p className="lg:col-span-4 text-base leading-relaxed opacity-80">
                  {t(service.description)}
                </p>
                <div className="lg:col-span-4 flex flex-col items-start justify-between gap-6">
                  <ul className="space-y-2 text-sm">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#C4A77D]" strokeWidth={2.2} />
                        <span>{t(item)}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#29212D] text-[#F5F0E9] text-sm font-medium transition-all duration-300 group-hover:bg-[#C4A77D] group-hover:text-[#191719] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>{t('Буйрутма берүү')}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Inline editorial lead-generation banner with warm neutral backdrop */}
        <Reveal delayMs={120} direction="scale" className="mt-12 md:mt-16">
          <div className="group relative rounded-[26px] bg-[#EADFD0] border border-[#C4A77D]/35 px-6 py-7 sm:px-10 sm:py-8 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 transition-transform duration-300 hover:-translate-y-0.5">
            <div className="relative z-10 max-w-[540px]">
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.05] text-[#29212D]">
                {t('Бизнесиңиз үчүн сайт керекпи?')}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#4A404D]">
                {t('Идеяңызды кыскача айтып бериңиз — сизге ылайыктуу түзүлүштү жана сунушту даярдайбыз.')}
              </p>
              <button
                type="button"
                onClick={() => onSelectService('websites')}
                className="group/btn mt-5 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#29212D] text-[#F5F0E9] text-sm font-medium hover:bg-[#43354A] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px] card-sheen"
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
