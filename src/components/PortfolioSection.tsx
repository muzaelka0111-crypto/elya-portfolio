import {useLang} from '../i18n';
import {useState, type MouseEvent} from 'react';
import {ArrowUpRight, Eye, Globe} from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type PortfolioProject,
  type ProjectCategory,
  type ServiceId,
} from '../data/studio';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface PortfolioSectionProps {
  onOpenPreview: (project: PortfolioProject) => void;
  onOrderSimilar: (serviceId: ServiceId, projectTitle: string) => void;
}

const FILTER_TABS: {key: ProjectCategory; label: string}[] = [
  {key: 'all', label: 'Бардыгы'},
  {key: 'website', label: 'Веб-сайттар'},
  {key: 'webapp', label: 'Веб-тиркемелер'},
];

const MARQUEE_ITEMS = [
  'Веб-сайттар',
  'Интернет-дүкөндөр',
  'Веб-тиркемелер',
  'AI & Автоматташтыруу',
  'Aura Dental',
  'Akylman',
  'Depter',
];

interface PortfolioCardProps {
  project: PortfolioProject;
  index: number;
  onOpenPreview: (project: PortfolioProject) => void;
  onOrderSimilar: (serviceId: ServiceId, projectTitle: string) => void;
}

function PortfolioCard({project, index, onOpenPreview, onOrderSimilar}: PortfolioCardProps) {
  const {t} = useLang();
  const [tilt, setTilt] = useState({rx: 0, ry: 0, mx: 0, my: 0, active: false});
  const isReversed = index % 2 === 1;
  const tone = index === 0 ? 'cream' : index === 1 ? 'lavender' : 'blush';
  const stageBg =
    index === 0 ? 'bg-[#EDE7DD]' : index === 1 ? 'bg-[#E9E4EC]' : 'bg-[#E7DDD0]';

  const handleStageMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: relY * -3.5,
      ry: relX * 4,
      mx: relX * 14,
      my: relY * 10,
      active: true,
    });
  };

  const handleStageLeave = () => {
    setTilt({rx: 0, ry: 0, mx: 0, my: 0, active: false});
  };

  return (
    <Reveal delayMs={index * 80} direction="up">
      <article
        style={{animationDelay: `${index * 90}ms`}}
        className="group/card animate-card-filter-in rounded-[28px] bg-[#FFFFFF] border border-[#B7AAA0]/30 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#B7AAA0]/55 hover:shadow-2xl hover:shadow-[#25232A]/7"
      >
        {/* Interactive 3D-depth Visual Stage */}
        <div
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          className={`lg:col-span-7 relative rounded-[22px] ${stageBg} p-4 sm:p-7 pb-10 sm:pb-12 border border-[#B7AAA0]/25 ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
          style={{perspective: '1200px'}}
        >
          {/* Desktop Mockup Frame with subtle interactive tilt */}
          <div
            className="w-[92%] sm:w-[88%] rounded-[14px] bg-[#25232A] p-2 sm:p-2.5 shadow-xl shadow-[#25232A]/14 border border-white/10 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: tilt.active
                ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(${tilt.mx * -0.4}px, ${tilt.my * -0.4}px, 0)`
                : 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
            }}
          >
            {/* Browser bar */}
            <div className="flex items-center justify-between gap-3 px-2 pb-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-[#D8C8B5]/70" />
                <span className="w-2 h-2 rounded-full bg-[#B7A9C5]/75" />
                <span className="w-2 h-2 rounded-full bg-[#F5F1EB]/35" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-[#F5F1EB]/75 bg-white/8 rounded-full px-3 py-0.5 truncate max-w-[75%]">
                <Globe className="w-3 h-3 shrink-0 opacity-70" />
                <span className="truncate">{t(project.domainLabel)}</span>
              </div>
              <span className="w-6 shrink-0" aria-hidden="true" />
            </div>

            {/* Desktop Screen */}
            <div className="rounded-[8px] overflow-hidden bg-[#EDE7DD] aspect-[16/10] relative">
              <SafeImage
                src={project.desktopImage}
                alt={`${project.title} — ${t('десктоп көрүнүшү')}`}
                fallbackTitle={project.title}
                fallbackTone={tone}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/card:scale-[1.05]"
              />
              <button
                type="button"
                onClick={() => onOpenPreview(project)}
                aria-label={`${project.title} ${t('долбоорун чоңойтуп көрүү')}`}
                className="absolute inset-0 bg-[#25232A]/0 hover:bg-[#25232A]/30 transition-colors duration-300 flex items-center justify-center opacity-0 hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFFFF] text-[#25232A] text-xs font-medium shadow-lg transition-transform duration-300 hover:scale-105">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t('Карап чыгуу')}</span>
                </span>
              </button>
            </div>
          </div>

          {/* Overlapping Mobile Mockup Frame with opposing parallax depth */}
          <div
            aria-label={`${project.title} — ${t('мобилдик көрүнүшү')}`}
            className="absolute right-3 sm:right-6 bottom-3 sm:bottom-5 w-[108px] sm:w-[138px] rounded-[20px] bg-[#25232A] p-1.5 shadow-2xl shadow-[#25232A]/24 border border-white/15 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: tilt.active
                ? `translate3d(${tilt.mx * 0.9}px, ${tilt.my * 0.7 - 8}px, 24px) rotateY(${tilt.ry * 1.1}deg)`
                : 'translate3d(0, 0, 0)',
            }}
          >
            <div className="mx-auto w-9 h-1 rounded-full bg-white/20 mb-1.5" />
            <div className="rounded-[14px] bg-[#F5F1EB] overflow-hidden">
              <div
                className={`${project.mobilePreview.accentBg} ${project.mobilePreview.accentText} p-2.5 sm:p-3`}
              >
                <p className="text-[8px] sm:text-[9px] opacity-75 leading-tight">
                  {t(project.mobilePreview.subtitle)}
                </p>
                <p className="text-[10px] sm:text-[11px] font-semibold mt-0.5 leading-tight truncate">
                  {project.mobilePreview.brand}
                </p>
                <p className="text-[8px] sm:text-[9px] opacity-85 mt-1.5 leading-snug line-clamp-2">
                  {t(project.mobilePreview.heading)}
                </p>
                <div className="mt-2 inline-block px-2 py-0.5 rounded-full bg-[#F5F1EB]/20 text-[8px] font-medium">
                  {t(project.mobilePreview.ctaLabel)}
                </div>
              </div>
              <div className="p-2 space-y-1 bg-[#F5F1EB]">
                {project.mobilePreview.cardLines.map((line) => (
                  <div
                    key={line}
                    className="rounded-[6px] bg-[#FFFFFF] px-2 py-1 text-[8px] sm:text-[9px] text-[#25232A] font-medium truncate border border-[#B7AAA0]/20"
                  >
                    {t(line)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div
          className={`lg:col-span-5 flex flex-col justify-center ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <p className="text-xs sm:text-sm text-[#635B54] font-medium">
            <span>{t(project.categoryLabel)}</span>
            <span aria-hidden="true" className="mx-2 text-[#B7A9C5]">
              ·
            </span>
            <span>{t(project.statusNote)}</span>
          </p>

          <h3 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-[#25232A]">
            {project.title}
          </h3>

          <p className="mt-3 text-sm sm:text-base text-[#635B54] leading-relaxed">
            {t(project.description)}
          </p>

          <ul className="mt-5 pt-5 border-t border-[#B7AAA0]/30 space-y-2 text-sm text-[#25232A]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#B7AAA0] font-semibold">
                  —
                </span>
                <span>{t(item)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm font-medium hover:bg-[#3A3642] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap min-h-[44px] card-sheen"
              >
                <span>{t('Көрүү')}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => onOpenPreview(project)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm font-medium hover:bg-[#3A3642] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer min-h-[44px] card-sheen"
              >
                <Eye className="w-4 h-4 shrink-0" />
                <span>{t('Көрүү')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onOrderSimilar(project.relatedService, project.title)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#B7AAA0] text-[#25232A] text-sm font-medium hover:border-[#25232A] hover:bg-[#F5F1EB] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <span>{t('Ушундай чечим буйрутма берүү')}</span>
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function PortfolioSection({onOpenPreview, onOrderSimilar}: PortfolioSectionProps) {
  const {t} = useLang();
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects =
    filter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.categoryKey === filter);

  return (
    <section id="portfolio" className="bg-[#EDE7DD]/65 border-t border-[#B7AAA0]/30 overflow-x-clip">
      {/* Subtle animated editorial marquee ribbon */}
      <div
        aria-hidden="true"
        className="marquee-track border-b border-[#B7AAA0]/25 bg-[#F5F1EB] py-3.5 overflow-hidden select-none"
      >
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0">
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${dupIndex}-${item}`}
                  className="inline-flex items-center text-xs sm:text-sm font-medium text-[#635B54] tracking-wide whitespace-nowrap"
                >
                  <span className="px-6">{t(item)}</span>
                  <span className="text-[#B7A9C5]">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        {/* Header + functional filter tabs */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#635B54] mb-3">
              {t('Портфолио · Чыныгы долбоорлор')}
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.9rem)] font-semibold tracking-tight leading-[1.12] text-[#25232A] text-balance">
              {t('Аткарылган иштерибиз')}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t('Долбоорлорду чыпкалоо')}
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border border-[#B7AAA0]/35 self-start md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                    isActive
                      ? 'bg-[#25232A] text-[#F5F1EB] shadow-sm'
                      : 'text-[#635B54] hover:text-[#25232A]'
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project showcases */}
        <div key={filter} className="space-y-12 md:space-y-16">
          {visibleProjects.map((project, index) => (
            <PortfolioCard
              key={project.id}
              project={project}
              index={index}
              onOpenPreview={onOpenPreview}
              onOrderSimilar={onOrderSimilar}
            />
          ))}
        </div>

        {/* Secondary editorial CTA */}
        <Reveal delayMs={100} direction="scale" className="mt-12 md:mt-16">
          <div className="rounded-[24px] bg-[#25232A] text-[#F5F1EB] px-6 py-8 sm:px-10 sm:py-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight">
                {t('Веб-тиркеме түзүүнү каалайсызбы?')}
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-[#F5F1EB]/75">
                {t('Бизнесиңизге ылайыктуу жеке онлайн-система же башкаруу панели тууралуу сүйлөшөлү.')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOrderSimilar('webapps', 'Веб-тиркеме')}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#D8C8B5] text-[#25232A] text-sm font-semibold hover:bg-[#E8DFD3] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
            >
              <span>{t('Долбоорду баштоо')}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
