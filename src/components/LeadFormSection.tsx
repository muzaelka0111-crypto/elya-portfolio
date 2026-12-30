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
      className="py-16 md:py-24 bg-[#25232A] text-[#F5F1EB] border-t border-[#25232A]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Refined quiet-luxury contact intro */}
          <Reveal direction="up" className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#D8C8B5] mb-3">
              {t('Байланыш · WhatsApp арыз')}
            </p>
            <h2 className="text-[clamp(1.9rem,3.5vw,3rem)] font-semibold tracking-tight leading-[1.1] text-[#F5F1EB] text-balance">
              {t('Идеяңызды биз менен ишке ашырыңыз')}
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed max-w-[44ch]">
              {t('Форманы толтуруп жиберсеңиз, арызыңыз дароо WhatsApp билдирүүсү түрүндө даярдалат. Долбоордун көлөмүн, мөөнөтүн жана сизге ылайыктуу чечимди бирге талкуулайбыз.')}
            </p>

            <div className="mt-10 pt-7 border-t border-[#B7AAA0]/25 space-y-4 text-sm">
              <div>
                <p className="text-[#F5F1EB]/55 text-xs">{t('Студия')}</p>
                <p className="mt-0.5 text-[#F5F1EB] font-medium">{STUDIO_CONFIG.brandFull}</p>
              </div>
              <div>
                <p className="text-[#F5F1EB]/55 text-xs">{t('Жайгашкан жери')}</p>
                <p className="mt-0.5 text-[#F5F1EB] font-medium">{t(STUDIO_CONFIG.location)}</p>
              </div>
              <div>
                <p className="text-[#F5F1EB]/55 text-xs">{t('Негизги канал')}</p>
                <p className="mt-0.5 text-[#F5F1EB] font-medium">
                  WhatsApp · Instagram ({STUDIO_CONFIG.instagramLabel})
                </p>
              </div>
              <div>
                <p className="text-[#F5F1EB]/55 text-xs">Email</p>
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="mt-0.5 inline-block text-[#F5F1EB] font-medium break-all link-editorial"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>
            </div>

            {/* Subtle warm-graphite framed showcase for the lavender 3D avatar */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <div className="relative w-44 sm:w-52 lg:w-64 rounded-[24px] bg-[#2E2B34] pt-4 px-3 overflow-hidden border border-[#B7A9C5]/20">
                <SafeImage
                  src={STUDIO_IMAGES.avatarLavender}
                  alt={t('ELGIZA студиясынын лаванда түстөгү 3D каарманы')}
                  fallbackTitle="ELGIZA"
                  fallbackTone="lavender"
                  className="w-full h-auto object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)] animate-float-gentle select-none"
                />
              </div>
            </div>
          </Reveal>

          {/* Right column: Pure White validated lead capture form */}
          <Reveal direction="up" delayMs={120} className="lg:col-span-7">
            <div className="rounded-[28px] bg-[#FFFFFF] text-[#25232A] p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/15">
              {submittedPayload ? (
                <div className="space-y-6 animate-device-swap">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#D8C8B5]/65 text-[#25232A] flex items-center justify-center shrink-0">
                      <Check className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#25232A]">
                        {t('Арызыңыз WhatsApp үчүн даяр!')}
                      </h3>
                      <p className="mt-1 text-sm text-[#635B54]">
                        {t('Төмөнкү баскычты басып, даяр текстти WhatsApp аркылуу жөнөтүңүз.')}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[18px] bg-[#F5F1EB] border border-[#B7AAA0]/30 p-4 sm:p-5 text-sm text-[#25232A] whitespace-pre-wrap leading-relaxed">
                    {submittedPayload.message}
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedPayload.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm font-medium hover:bg-[#3A3642] transition-colors min-h-[48px]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>{t('WhatsApp аркылуу жөнөтүү')}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#B7AAA0] text-[#25232A] text-sm font-medium hover:border-[#25232A] hover:bg-[#F5F1EB] transition-colors cursor-pointer min-h-[48px]"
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
                    className="text-sm font-medium text-[#635B54] hover:text-[#25232A] underline underline-offset-4 cursor-pointer"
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
                        className="block text-sm font-medium text-[#25232A] mb-2"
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
                        className={`w-full rounded-[14px] bg-[#F5F1EB]/75 border px-4 py-3 text-sm sm:text-base text-[#25232A] placeholder:text-[#635B54]/60 focus:bg-[#FFFFFF] transition-colors min-h-[48px] ${
                          errors.name ? 'border-[#8E3B46]' : 'border-[#B7AAA0]/45'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#8E3B46] font-medium">{t(errors.name)}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-sm font-medium text-[#25232A] mb-2"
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
                        className={`w-full rounded-[14px] bg-[#F5F1EB]/75 border px-4 py-3 text-sm sm:text-base text-[#25232A] placeholder:text-[#635B54]/60 focus:bg-[#FFFFFF] transition-colors min-h-[48px] tabular-nums ${
                          errors.phone ? 'border-[#8E3B46]' : 'border-[#B7AAA0]/45'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#8E3B46] font-medium">{t(errors.phone)}</p>
                      )}
                    </div>
                  </div>

                  {/* Service selector */}
                  <div>
                    <span className="block text-sm font-medium text-[#25232A] mb-2">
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
                                ? 'bg-[#25232A] text-[#F5F1EB] border-[#25232A]'
                                : 'bg-[#F5F1EB]/65 text-[#25232A] border-[#B7AAA0]/40 hover:border-[#25232A]/45'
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
                      className="block text-sm font-medium text-[#25232A] mb-2"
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
                      className={`w-full rounded-[14px] bg-[#F5F1EB]/75 border px-4 py-3 text-sm sm:text-base text-[#25232A] placeholder:text-[#635B54]/60 focus:bg-[#FFFFFF] transition-colors resize-none ${
                        errors.description ? 'border-[#8E3B46]' : 'border-[#B7AAA0]/45'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-[#8E3B46] font-medium">
                        {t(errors.description)}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25232A] text-[#F5F1EB] text-sm sm:text-base font-medium hover:bg-[#3A3642] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer min-h-[52px] card-sheen"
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
