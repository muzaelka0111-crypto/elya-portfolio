import {useLang} from '../i18n';
import {useEffect, useRef, useState, type FormEvent} from 'react';
import {Check, Copy, MessageCircle, ArrowUpRight} from 'lucide-react';
import {
  buildWhatsAppUrl,
  SERVICES,
  STUDIO_CONFIG,
  STUDIO_IMAGES,
  type ServiceId,
} from '../data/studio';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

interface LeadFormSectionProps {
  selectedService: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
  prefillProject: string | null;
}

interface FormErrors {
  name?: string;
  phone?: string;
  description?: string;
}

export function LeadFormSection({
  selectedService,
  onServiceChange,
  prefillProject,
}: LeadFormSectionProps) {
  const {t, lang} = useLang();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<{
    url: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const autoNote = useRef('');

  const buildNote = () =>
    `«${t(prefillProject ?? '')}» ${t('долбооруна окшош чечим тууралуу сүйлөшкүм келет.')}`;

  useEffect(() => {
    if (prefillProject) setSubmittedPayload(null);
  }, [prefillProject]);

  useEffect(() => {
    if (!prefillProject) return;
    const note = buildNote();
    const previous = autoNote.current;
    autoNote.current = note;
    setDescription((prev) => (prev.trim() === '' || prev === previous ? note : prev));
  }, [prefillProject, lang]);

  useEffect(() => {
    setSubmittedPayload(null);
  }, [lang]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Сураныч, аты-жөнүңүздү жазыңыз.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = 'Туура телефон же WhatsApp номерин көрсөтүңүз.';
    }
    if (description.trim().length < 8) {
      nextErrors.description = 'Долбоор тууралуу кыскача маалымат жазыңыз.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceObj = SERVICES.find((s) => s.id === selectedService) || SERVICES[0];
    const result = buildWhatsAppUrl({
      name,
      phone,
      serviceTitle: t(serviceObj.title),
      description,
      t,
    });
    setSubmittedPayload(result);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setCopied(false);
  };

  return (
    <section
      id="contact"
      className="sheet py-20 md:py-28 text-[#F3F1F5] bg-[radial-gradient(90%_70%_at_80%_10%,#2f2a48_0%,#171720_60%)]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Refined quiet-luxury contact intro */}
          <Reveal direction="up" className="lg:col-span-5">
            <h2 className="display-title">
              {t('Идеяңызды биз менен ишке ашырыңыз')}
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#F3F1F5]/75 leading-relaxed max-w-[44ch]">
              {t('Форманы толтуруп жиберсеңиз, арызыңыз дароо WhatsApp билдирүүсү түрүндө даярдалат. Долбоордун көлөмүн, мөөнөтүн жана сизге ылайыктуу чечимди бирге талкуулайбыз.')}
            </p>

            <div className="mt-10 pt-7 border-t border-[#B8A8FF]/25 space-y-4 text-sm">
              <div>
                <p className="text-[#F3F1F5]/55 text-xs">{t('Студия')}</p>
                <p className="mt-0.5 text-[#F3F1F5] font-medium">{STUDIO_CONFIG.brandFull}</p>
              </div>
              <div>
                <p className="text-[#F3F1F5]/55 text-xs">{t('Жайгашкан жери')}</p>
                <p className="mt-0.5 text-[#F3F1F5] font-medium">{t(STUDIO_CONFIG.location)}</p>
              </div>
              <div>
                <p className="text-[#F3F1F5]/55 text-xs">{t('Негизги канал')}</p>
                <p className="mt-0.5 text-[#F3F1F5] font-medium">
                  WhatsApp · Instagram ({STUDIO_CONFIG.instagramLabel})
                </p>
              </div>
              <div>
                <p className="text-[#F3F1F5]/55 text-xs">Email</p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="mt-0.5 inline-block text-[#F3F1F5] font-medium break-all link-editorial"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>
            </div>

            {/* Subtle warm-graphite framed showcase for the lavender 3D avatar */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <div className="relative w-44 sm:w-52 lg:w-64 rounded-[24px] bg-[#292438] pt-4 px-3 overflow-hidden border border-[#5A4FA8]/20">
                <SafeImage
                  src={STUDIO_IMAGES.avatarWhiteSuit}
                  alt={t('ELGIZA студиясынын 3D каарманы')}
                  fallbackTitle="ELGIZA"
                  fallbackTone="lavender"
                  className="w-full h-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)] animate-float-gentle select-none"
                />
              </div>
            </div>
          </Reveal>

          {/* Right column: Pure White validated lead capture form */}
          <Reveal direction="up" delayMs={120} className="lg:col-span-7">
            <div className="glass rounded-[28px] text-[#F3F1F5] p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/30">
              {submittedPayload ? (
                <div className="space-y-6 animate-device-swap">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#B8A8FF]/65 text-[#F3F1F5] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#F3F1F5]">
                        {t('Арызыңыз WhatsApp үчүн даяр!')}
                      </h3>
                      <p className="mt-1 text-sm text-[#BFC4D2]">
                        {t('Төмөнкү баскычты басып, даяр текстти WhatsApp аркылуу жөнөтүңүз.')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-white/[0.07] border border-[#B8A8FF]/30 p-4 sm:p-5 text-sm text-[#F3F1F5] whitespace-pre-wrap leading-relaxed">
                    {submittedPayload.message}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedPayload.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#B8A8FF] text-[#171720] text-sm font-medium hover:bg-[#F3F1F5] transition-colors min-h-[48px]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{t('WhatsApp аркылуу жөнөтүү')}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#B8A8FF] text-[#F3F1F5] text-sm font-medium hover:border-[#B8A8FF] hover:bg-white/10 transition-colors cursor-pointer min-h-[48px]"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" />
                          <span>{t('Көчүрүлдү')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" />
                          <span>{t('Текстти көчүрүү')}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-medium text-[#BFC4D2] hover:text-[#F3F1F5] underline underline-offset-4 cursor-pointer"
                  >
                    {t('Маалыматтарды өзгөртүү')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="lead-name"
                        className="block text-sm font-medium text-[#F3F1F5] mb-2"
                      >
                        {t('Аты-жөнүңүз')}
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({...prev, name: undefined}));
                        }}
                        placeholder={t('Мисалы, Айзада')}
                        className={`w-full rounded-[14px] bg-white/[0.07] border px-4 py-3 text-sm sm:text-base text-[#F3F1F5] placeholder:text-[#BFC4D2]/60 focus:bg-white/[0.12] transition-colors min-h-[48px] ${
                          errors.name ? 'border-[#FF9DAE]' : 'border-[#B8A8FF]/45'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#FF9DAE] font-medium">{t(errors.name)}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-sm font-medium text-[#F3F1F5] mb-2"
                      >
                        {t('Телефон / WhatsApp')}
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({...prev, phone: undefined}));
                        }}
                        placeholder="+996 700 000 000"
                        className={`w-full rounded-[14px] bg-white/[0.07] border px-4 py-3 text-sm sm:text-base text-[#F3F1F5] placeholder:text-[#BFC4D2]/60 focus:bg-white/[0.12] transition-colors min-h-[48px] tabular-nums ${
                          errors.phone ? 'border-[#FF9DAE]' : 'border-[#B8A8FF]/45'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#FF9DAE] font-medium">{t(errors.phone)}</p>
                      )}
                    </div>
                  </div>

                  {/* Service selector */}
                  <div>
                    <span className="block text-sm font-medium text-[#F3F1F5] mb-2">
                      {t('Кайсы кызмат керек?')}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICES.map((service) => {
                        const isSelected = selectedService === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => onServiceChange(service.id)}
                            className={`text-left rounded-[14px] px-4 py-3 text-sm font-medium border transition-colors cursor-pointer min-h-[46px] ${
                              isSelected
                                ? 'bg-[#B8A8FF] text-[#171720] border-[#B8A8FF]'
                                : 'bg-white/[0.05] text-[#F3F1F5] border-[#BFC4D2]/25 hover:border-[#B8A8FF]'
                            }`}
                          >
                            {t(service.title)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label
                      htmlFor="lead-description"
                      className="block text-sm font-medium text-[#F3F1F5] mb-2"
                    >
                      {t('Долбоор тууралуу кыскача')}
                    </label>
                    <textarea
                      id="lead-description"
                      rows={4}
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) {
                          setErrors((prev) => ({...prev, description: undefined}));
                        }
                      }}
                      placeholder={t('Бизнесиңиз эмне жөнүндө, кандай сайт же веб-тиркеме керек?')}
                      className={`w-full rounded-[14px] bg-white/[0.07] border px-4 py-3 text-sm sm:text-base text-[#F3F1F5] placeholder:text-[#BFC4D2]/60 focus:bg-white/[0.12] transition-colors resize-none ${
                        errors.description ? 'border-[#FF9DAE]' : 'border-[#B8A8FF]/45'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-[#FF9DAE] font-medium">
                        {t(errors.description)}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#B8A8FF] text-[#171720] text-sm sm:text-base font-medium hover:bg-[#F3F1F5] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[52px] card-sheen"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>{t('WhatsApp арыз даярдоо')}</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
