import {useLang} from '../i18n';
import {ArrowUpRight, Check} from 'lucide-react';
import {SERVICES, type ServiceId} from '../data/studio';
import {Reveal} from './Reveal';
import {ServiceVideo} from './ServiceVideo';
import {TargetShowcase} from './TargetShowcase';
import {ChromeRing} from './ChromeRing';

// The videos sit flush against the card edges; negative margins cancel the card padding.
const VIDEO_LAYOUT = {
  laptop:
    'video-blend-corner w-[280px] max-w-full self-center -mb-6 sm:self-end sm:w-[240px] sm:-mb-9 sm:-mr-9 lg:w-[270px] xl:w-[310px]',
  tablet:
    'video-blend-side w-[280px] max-w-full self-center -mb-6 sm:-mb-9 lg:self-auto lg:w-[250px] lg:-my-9 lg:-mr-9 xl:w-[280px]',
};

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const {t} = useLang();
  return (
    <section id="services" className="sheet overflow-hidden bg-[#F3F1F5] py-20 md:py-28">
      {/* Soft lavender and champagne light, so the frosted cards have something to blur */}
      <div aria-hidden="true" className="glow-orb -left-40 top-[14%] w-[560px] h-[560px]" />
      <div aria-hidden="true" className="glow-orb -right-48 top-[44%] w-[620px] h-[620px]" />
      <div aria-hidden="true" className="glow-orb glow-orb-gold left-[30%] bottom-[6%] w-[420px] h-[420px]" />
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 md:mb-16">
          <h2 className="display-title lg:col-span-7">{t('Биз эмне жасайбыз?')}</h2>
          <p className="lg:col-span-5 text-base text-[#55536A] leading-relaxed">
            {t('Биздин негизги ишибиз — бизнес үчүн натыйжалуу сайттар, онлайн-дүкөндөр жана веб-тиркемелер. AI жана 3D визуал болсо брендиңизди айырмалап турган кошумча күч.')}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5">
          {SERVICES.map((service, idx) => {
            if (service.id === 'target_ads') {
              return (
                <Reveal key={service.id} direction="scale" className="lg:col-span-12 flex mt-4 md:mt-8">
                  <TargetShowcase service={service} onSelect={() => onSelectService(service.id)} />
                </Reveal>
              );
            }
            const featured = service.id === 'websites';
            const dark = featured;
            const wide = service.id === 'ai_automation';
            const span = featured ? 'lg:col-span-7 lg:row-span-2' : wide ? 'lg:col-span-12' : 'lg:col-span-5';
            const video = featured ? 'laptop' : service.id === 'ai_automation' ? 'tablet' : null;
            return (
              <Reveal key={service.id} delayMs={idx * 80} className={`${span} flex`}>
                <article
                  className={`w-full overflow-hidden rounded-[28px] p-6 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#292438]/15 ${
                    dark ? 'glass-edge bg-[#292438] text-[#F3F1F5]' : 'glass-light text-[#171720]'
                  } ${wide ? 'lg:flex-row lg:items-center' : ''}`}
                >
                  <div className={wide ? 'lg:max-w-[42%]' : ''}>
                    <p className={`text-sm ${dark ? 'text-[#B8A8FF]' : 'text-[#5A4FA8]'}`}>{t(service.shortTag)}</p>
                    <h3
                      className={`mt-3 font-editorial font-medium tracking-tight leading-[1.12] ${
                        featured ? 'text-3xl sm:text-5xl' : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {t(service.title)}
                    </h3>
                    <p className={`mt-4 leading-relaxed max-w-[52ch] ${featured ? 'text-base sm:text-lg' : 'text-sm sm:text-base'} ${dark ? 'text-[#BFC4D2]' : 'text-[#55536A]'}`}>
                      {t(service.description)}
                    </p>
                  </div>
                  {/* 'contents' lets the wide card lay these out directly in its own row */}
                  <div className={featured ? 'flex flex-col sm:flex-row sm:items-end sm:justify-between gap-7' : 'contents'}>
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
                    {video && <ServiceVideo name={video} className={VIDEO_LAYOUT[video]} />}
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

            {/* Brand mark: the chrome ring around a graphite disc, as in the hero */}
            <div aria-hidden="true" className="relative w-36 h-36 sm:w-44 sm:h-44 shrink-0 self-center md:mr-6 pointer-events-none">
              <div className="absolute inset-[6%] rounded-full bg-gradient-to-b from-[#3B3552] to-[#292438]" />
              <ChromeRing className="absolute inset-0 w-full h-full animate-orbit" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
