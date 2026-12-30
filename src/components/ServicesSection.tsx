import {useLang} from '../i18n';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, STUDIO_IMAGES, type ServiceId} from '../data/studio';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

const SURFACE_STYLES: Record<
  (typeof SERVICES)[number]['accentSurface'],
  {
    card: string;
    number: string;
    tag: string;
    title: string;
    desc: string;
    list: string;
    check: string;
    button: string;
  }
> = {
  graphite: {
    card: 'bg-[#25232A] text-[#F5F1EB] border-[#25232A]',
    number: 'text-[#D8C8B5]',
    tag: 'text-[#F5F1EB]/70',
    title: 'text-[#F5F1EB]',
    desc: 'text-[#F5F1EB]/80',
    list: 'text-[#F5F1EB]/90',
    check: 'text-[#B7A9C5]',
    button: 'bg-[#F5F1EB] text-[#25232A] hover:bg-[#D8C8B5]',
  },
  blush: {
    card: 'bg-[#E6DACB] text-[#25232A] border-[#B7AAA0]/35',
    number: 'text-[#635B54]',
    tag: 'text-[#635B54]',
    title: 'text-[#25232A]',
    desc: 'text-[#4B4540]',
    list: 'text-[#25232A]',
    check: 'text-[#635B54]',
    button: 'bg-[#25232A] text-[#F5F1EB] hover:bg-[#3A3642]',
  },
  lavender: {
    card: 'bg-[#FFFFFF] text-[#25232A] border-[#B7AAA0]/40',
    number: 'text-[#7B6E87]',
    tag: 'text-[#635B54]',
    title: 'text-[#25232A]',
    desc: 'text-[#4B4540]',
    list: 'text-[#25232A]',
    check: 'text-[#B7A9C5]',
    button: 'bg-[#25232A] text-[#F5F1EB] hover:bg-[#3A3642]',
  },
  cream: {
    card: 'bg-[#EDE7DD] text-[#25232A] border-[#B7AAA0]/35',
    number: 'text-[#635B54]',
    tag: 'text-[#635B54]',
    title: 'text-[#25232A]',
    desc: 'text-[#4B4540]',
    list: 'text-[#25232A]',
    check: 'text-[#635B54]',
    button: 'bg-[#25232A] text-[#F5F1EB] hover:bg-[#3A3642]',
  },
};

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const {t} = useLang();
  return (
    <section id="services" className="py-16 md:py-24 border-t border-[#B7AAA0]/30">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#635B54] mb-3">
              {t('Кызматтар · Негизги багыттар')}
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold tracking-tight leading-[1.12] text-[#25232A] text-balance">
              {t('Биз эмне жасайбыз?')}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#635B54] leading-relaxed">
              {t('Биздин негизги ишибиз — бизнес үчүн натыйжалуу сайттар, онлайн-дүкөндөр жана веб-тиркемелер. AI жана 3D визуал болсо брендиңизди айырмалап турган кошумча күч.')}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric Bento Grid with refined tonal contrast */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {SERVICES.map((service, idx) => {
            const style = SURFACE_STYLES[service.accentSurface];
            const spanClass =
              service.id === 'websites'
                ? 'md:col-span-12 lg:col-span-7'
                : service.id === 'ecommerce'
                  ? 'md:col-span-6 lg:col-span-5'
                  : service.id === 'webapps'
                    ? 'md:col-span-6 lg:col-span-6'
                    : 'md:col-span-12 lg:col-span-6';

            return (
              <Reveal key={service.id} delayMs={idx * 90} direction="up" className={`${spanClass} flex`}>
                <article
                  className={`group w-full rounded-[26px] border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#25232A]/6 card-sheen ${style.card}`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4 mb-6">
                      <span
                        className={`text-sm font-semibold tabular-nums tracking-wide ${style.number}`}
                      >
                        {service.number}.
                      </span>
                      <span className={`text-xs sm:text-sm ${style.tag}`}>{t(service.shortTag)}</span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-semibold tracking-tight leading-snug ${style.title}`}
                    >
                      {t(service.title)}
                    </h3>

                    <p className={`mt-3 text-sm sm:text-base leading-relaxed max-w-[54ch] ${style.desc}`}>
                      {t(service.description)}
                    </p>

                    <ul className={`mt-6 space-y-2.5 text-sm ${style.list}`}>
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110 ${style.check}`}
                            strokeWidth={2}
                          />
                          <span>{t(item)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-current/12 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className={`group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer min-h-[44px] ${style.button}`}
                    >
                      <span>{t('Буйрутма берүү')}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Inline editorial lead-generation banner with warm neutral backdrop */}
        <Reveal delayMs={120} direction="scale" className="mt-12 md:mt-16">
          <div className="group relative rounded-[26px] bg-[#E9E0D3] border border-[#B7AAA0]/35 px-6 py-7 sm:px-10 sm:py-8 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 transition-transform duration-300 hover:-translate-y-0.5">
            <div className="relative z-10 max-w-[540px]">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#25232A]">
                {t('Бизнесиңиз үчүн сайт керекпи?')}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#4B4540]">
                {t('Идеяңызды кыскача айтып бериңиз — сизге ылайыктуу түзүлүштү жана сунушту даярдайбыз.')}
              </p>
              <button
                type="button"
                onClick={() => onSelectService('websites')}
                className="group/btn mt-5 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm font-medium hover:bg-[#3A3642] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px] card-sheen"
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
