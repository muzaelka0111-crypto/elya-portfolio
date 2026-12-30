import {useLang} from '../i18n';
import {useEffect, useState} from 'react';
import {ArrowUpRight, Globe, Monitor, Smartphone, X} from 'lucide-react';
import type {PortfolioProject, ServiceId} from '../data/studio';
import {SafeImage} from './SafeImage';

interface ProjectPreviewModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onOrderSimilar: (serviceId: ServiceId, projectTitle: string) => void;
}

export function ProjectPreviewModal({
  project,
  onClose,
  onOrderSimilar,
}: ProjectPreviewModalProps) {
  const {t} = useLang();
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    setViewMode('desktop');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#25232A]/75 backdrop-blur-sm animate-modal-fade"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] max-h-[90vh] overflow-y-auto rounded-[28px] bg-[#F5F1EB] text-[#25232A] border border-[#B7AAA0]/35 shadow-2xl p-5 sm:p-8 animate-modal-pop"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#B7AAA0]/30">
          <div>
            <p className="text-xs sm:text-sm text-[#635B54]">
              <span>{t(project.categoryLabel)}</span>
              <span aria-hidden="true" className="mx-2 text-[#B7A9C5]">
                ·
              </span>
              <span>{t(project.statusNote)}</span>
            </p>
            <h3
              id="preview-modal-title"
              className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-[#25232A]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label={t('Терезени жабуу')}
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-[#FFFFFF] border border-[#B7AAA0]/30 text-[#25232A] hover:bg-[#25232A] hover:text-[#F5F1EB] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Device toggle */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FFFFFF] border border-[#B7AAA0]/35">
            <button
              type="button"
              onClick={() => setViewMode('desktop')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                viewMode === 'desktop'
                  ? 'bg-[#25232A] text-[#F5F1EB] shadow-sm'
                  : 'text-[#635B54] hover:text-[#25232A]'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>{t('Компьютер')}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('mobile')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 cursor-pointer whitespace-nowrap ${
                viewMode === 'mobile'
                  ? 'bg-[#25232A] text-[#F5F1EB] shadow-sm'
                  : 'text-[#635B54] hover:text-[#25232A]'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>{t('Телефон')}</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-[#635B54]">
            <Globe className="w-3.5 h-3.5" />
            <span>{t(project.domainLabel)}</span>
          </div>
        </div>

        {/* Device preview stage */}
        <div className="mt-5 rounded-[22px] bg-[#EDE7DD] border border-[#B7AAA0]/30 p-4 sm:p-8 flex items-center justify-center min-h-[280px]">
          {viewMode === 'desktop' ? (
            <div
              key="desktop"
              className="w-full rounded-[14px] bg-[#25232A] p-2.5 shadow-xl animate-device-swap"
            >
              <div className="flex items-center gap-1.5 px-2 pb-2">
                <span className="w-2 h-2 rounded-full bg-[#D8C8B5]/70" />
                <span className="w-2 h-2 rounded-full bg-[#B7A9C5]/75" />
                <span className="w-2 h-2 rounded-full bg-[#F5F1EB]/35" />
              </div>
              <div className="rounded-[8px] overflow-hidden aspect-[16/9] bg-[#FFFFFF]">
                <SafeImage
                  src={project.desktopImage}
                  alt={`${project.title} — ${t('толук десктоп көрүнүшү')}`}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div
              key="mobile"
              className="w-[240px] sm:w-[260px] rounded-[28px] bg-[#25232A] p-2.5 shadow-2xl border border-white/10 animate-device-swap"
            >
              <div className="mx-auto w-14 h-1.5 rounded-full bg-white/20 mb-2" />
              <div className="rounded-[20px] bg-[#F5F1EB] overflow-hidden">
                <div
                  className={`${project.mobilePreview.accentBg} ${project.mobilePreview.accentText} p-5`}
                >
                  <p className="text-[11px] opacity-80">{t(project.mobilePreview.subtitle)}</p>
                  <p className="text-lg font-semibold mt-0.5">{project.mobilePreview.brand}</p>
                  <p className="text-sm opacity-90 mt-3 leading-snug">
                    {t(project.mobilePreview.heading)}
                  </p>
                  <div className="mt-4 inline-flex px-3.5 py-1.5 rounded-full bg-[#F5F1EB]/20 text-xs font-medium">
                    {t(project.mobilePreview.ctaLabel)}
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  {project.mobilePreview.cardLines.map((line) => (
                    <div
                      key={line}
                      className="rounded-[12px] bg-[#FFFFFF] border border-[#B7AAA0]/25 px-3.5 py-2.5 text-xs font-medium text-[#25232A]"
                    >
                      {t(line)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Description & actions */}
        <p className="mt-6 text-sm sm:text-base text-[#635B54] leading-relaxed">
          {t(project.description)}
        </p>

        <div className="mt-6 pt-5 border-t border-[#B7AAA0]/30 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm font-medium hover:bg-[#3A3642] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>{t('Түз шилтемени ачуу')}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderSimilar(project.relatedService, project.title);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#B7AAA0] text-[#25232A] text-sm font-medium hover:border-[#25232A] hover:bg-[#FFFFFF] transition-colors whitespace-nowrap cursor-pointer min-h-[44px]"
            >
              <span>{t('Ушундай чечим буйрутма берүү')}</span>
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-medium text-[#635B54] hover:text-[#25232A] px-3 py-2 cursor-pointer"
          >
            {t('Жабуу')}
          </button>
        </div>
      </div>
    </div>
  );
}
