export const STUDIO_CONFIG = {
  brandName: 'ELGIZA',
  brandFull: 'ELGIZA — AI & Digital Studio',
  // Replace with your real WhatsApp number in international digits-only format (e.g. "996700123456").
  // When empty, WhatsApp opens directly with the pre-filled message so you can choose the chat.
  whatsappNumber: '996705113114',
  email: 'alikovaelgiza@gmail.com',
  location: 'Бишкек · Онлайн бүткүл Кыргызстан боюнча',
  instagramLabel: '@elgiza.digital',
  instagramUrl: 'https://www.instagram.com/elgiza.digital/',
};

export const STUDIO_IMAGES = {
  avatarWhiteSuit: '/assets/avatars/elgiza_white_suit.png',
  avatarCreamCoat: '/assets/avatars/elgiza_cream_coat.png',
  avatarPortrait: '/assets/avatars/elgiza_portrait.png',
  avatarLavender: '/assets/avatars/elgiza_lavender.png',
  auraDental: new URL('../assets/images/mockup_aura_dental_1798605447953.jpg', import.meta.url).href,
  akylman: new URL('../assets/images/mockup_akylman_1798605447305.jpg', import.meta.url).href,
  depter: new URL('../assets/images/mockup_depter_1798605448297.jpg', import.meta.url).href,
} as const;

export type ServiceId = 'websites' | 'ecommerce' | 'webapps' | 'ai_automation' | 'target_ads';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  accentSurface: 'graphite' | 'cream' | 'lavender' | 'blush';
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'websites',
    number: '01',
    title: 'Веб-сайттар жана Landing Page',
    shortTag: 'Негизги багыт · Бизнес үчүн',
    description:
      'Кардарларды ишенимге ээ кылып, түз байланышка алып чыгуучу заманбап корпоративдик сайттар жана сатуу баракчалары. Телефонго да, компьютерге да толук ыңгайлаштырылат.',
    deliverables: [
      'Жеке дизайн жана брендингге шайкеш визуал',
      'Мобилдик түзмөктөргө (Instagram трафигине) 100% адаптив',
      'WhatsApp жана формалар аркылуу ыкчам арыз кабыл алуу',
    ],
    accentSurface: 'graphite',
    featured: true,
  },
  {
    id: 'ecommerce',
    number: '02',
    title: 'Интернет-дүкөндөр',
    shortTag: 'Онлайн сатуу · Каталог',
    description:
      'Товарларды ыңгайлуу көрүү, чыпкалоо, себетке кошуу жана буйрутманы онлайн же WhatsApp аркылуу жиберүү системасы.',
    deliverables: [
      'Товар каталогу жана категориялар',
      'Себет жана буйрутма берүү агымы',
      'Башкарууга жеңил структура',
    ],
    accentSurface: 'blush',
  },
  {
    id: 'webapps',
    number: '03',
    title: 'Веб-тиркемелер',
    shortTag: 'Жеке система · Онлайн сервис',
    description:
      'Бизнес процесстерди, эсеп-кысапты, жазууларды же ички команданын ишин жөнөкөйлөтүүгө арналган браузерде иштөөчү заманбап тиркемелер.',
    deliverables: [
      'Интерактивдүү интерфейс жана жеке логика',
      'Коопсуз маалыматтарды сактоо',
      'Мобилдик жана десктоп версия',
    ],
    accentSurface: 'lavender',
  },
  {
    id: 'ai_automation',
    number: '04',
    title: 'AI жана бизнес автоматташтыруу',
    shortTag: 'Убакытты үнөмдөө · Автоматика',
    description:
      'Кайталануучу иштерди, кардарларга жооп берүүнү жана маалыматтарды иреттөөнү автоматташтыруучу акылдуу куралдар жана уникалдуу визуалдык элементтер.',
    deliverables: [
      'AI куралдарын бизнеске интеграциялоо',
      'Арыздарды автоматтык иштетүү агымдары',
      'Бренд үчүн өзгөчө визуалдык акцентер',
    ],
    accentSurface: 'cream',
  },
  {
    id: 'target_ads',
    number: '05',
    title: 'Максаттуу жарнама жана илгерилетүү',
    shortTag: 'Target Advertising · Meta Ads',
    description:
      'Бизнесиңизге керектүү кардарларды тартуу үчүн Instagram жана Facebook платформаларында максаттуу жарнаманы даярдайбыз, жөндөйбүз жана жүргүзөбүз.',
    deliverables: [
      'Максаттуу аудиторияны талдоо',
      'Жарнама стратегиясын иштеп чыгуу',
      'Meta Ads жөндөө',
      'AI колдонуп жарнама креативдерин жасоо',
      'Жарнама кампанияларын ишке киргизүү жана оптималдаштыруу',
      'Жарнаманын натыйжалуулугун талдоо',
    ],
    accentSurface: 'graphite',
  },
];

export type ProjectCategory = 'all' | 'website' | 'webapp';

export interface PortfolioProject {
  id: string;
  title: string;
  categoryLabel: string;
  categoryKey: Exclude<ProjectCategory, 'all'>;
  relatedService: ServiceId;
  domainLabel: string;
  liveUrl?: string;
  desktopImage: string;
  description: string;
  statusNote: string;
  highlights: string[];
  mobilePreview: {
    brand: string;
    subtitle: string;
    heading: string;
    ctaLabel: string;
    accentBg: string;
    accentText: string;
    cardLines: string[];
  };
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aura-dental',
    title: 'Aura Dental',
    categoryLabel: 'Веб-сайт · Стоматологиялык клиника',
    categoryKey: 'website',
    relatedService: 'websites',
    domainLabel: 'aura-dental-tau-nine.vercel.app',
    liveUrl: 'https://aura-dental-tau-nine.vercel.app',
    desktopImage: STUDIO_IMAGES.auraDental,
    description:
      'Стоматологиялык клиника үчүн иштелип чыккан таза, ишенимдүү жана эстетикалык веб-сайт. Негизги басым — клиника тууралуу маалыматты, кызматтарды жана байланышуу жолдорун кардарга ыңгайлуу жеткирүү.',
    statusNote: 'Онлайн жарыяланган',
    highlights: [
      'Заманбап, тынч жана премиум медициналык визуал',
      'Телефонго жана компьютерге ыңгайлашкан интерфейс',
      'Байланыш жана онлайн жазылуу багыттамалары',
    ],
    mobilePreview: {
      brand: 'Aura Dental',
      subtitle: 'Стоматология',
      heading: 'Сиздин жылмаюуңуз — биздин камкордук',
      ctaLabel: 'Көрүү',
      accentBg: 'bg-[#292438]',
      accentText: 'text-[#F3F1F5]',
      cardLines: ['Кызматтар', 'Дарыгерлер', 'Байланыш'],
    },
  },
  {
    id: 'akylman',
    title: 'Akylman',
    categoryLabel: 'Веб-платформа · Билим берүү',
    categoryKey: 'website',
    relatedService: 'websites',
    domainLabel: 'akylman-nu.vercel.app',
    liveUrl: 'https://akylman-nu.vercel.app',
    desktopImage: STUDIO_IMAGES.akylman,
    description:
      'Заманбап маалыматтык жана билим берүүчү веб-долбоор. Окурмандар жана колдонуучулар үчүн маалыматты ыңгайлуу кабыл алууга багытталган структураланган интерфейс.',
    statusNote: 'Онлайн жарыяланган',
    highlights: [
      'Иреттүү маалымат архитектурасы',
      'Окууга жеңил типографика жана таза дизайн',
      'Ар кандай экран өлчөмдөрүнө адаптивдүү макет',
    ],
    mobilePreview: {
      brand: 'Akylman',
      subtitle: 'Веб-платформа',
      heading: 'Билим жана маалымат бир жерде',
      ctaLabel: 'Ачуу',
      accentBg: 'bg-[#5A4FA8]',
      accentText: 'text-[#F3F1F5]',
      cardLines: ['Багыттар', 'Материалдар', 'Долбоор тууралуу'],
    },
  },
  {
    id: 'depter',
    title: 'Depter',
    categoryLabel: 'Веб-тиркеме · Санариптик жумуш мейкиндиги',
    categoryKey: 'webapp',
    relatedService: 'webapps',
    domainLabel: 'depter-pi.vercel.app',
    liveUrl: 'https://depter-pi.vercel.app',
    desktopImage: STUDIO_IMAGES.depter,
    description:
      'Күндөлүк жазууларды, иштерди жана маалыматтарды бир жерден ыңгайлуу жүргүзүү үчүн жасалган минималисттик веб-тиркеме. Жөнөкөй интерфейси тез иштөөгө шарт түзөт.',
    statusNote: 'Веб-тиркеме долбоору',
    highlights: [
      'Тынч, алаксытпаган жумуш интерфейси',
      'Жазууларды жана иштерди иреттүү сактоо',
      'Браузерде жеңил жана ылдам иштөө',
    ],
    mobilePreview: {
      brand: 'Depter',
      subtitle: 'Веб-тиркеме',
      heading: 'Бардык жазууларыңыз иреттүү',
      ctaLabel: 'Ачуу',
      accentBg: 'bg-[#5E534A]',
      accentText: 'text-[#F3F1F5]',
      cardLines: ['Жазуулар', 'Иштер', 'Иреттөө'],
    },
  },
];

export const FOCUS_DISTRIBUTION = [
  {
    percent: '70%',
    label: 'Веб-сайттар жана Landing Page',
    note: 'Бизнесиңиздин онлайн жүзү жана сатуу куралы',
  },
  {
    percent: '20%',
    label: 'Веб-тиркемелер жана интернет-дүкөндөр',
    note: 'Ыңгайлуу сатуу жана башкаруу системалары',
  },
  {
    percent: '10%',
    label: 'AI, автоматташтыруу жана визуал',
    note: 'Акылдуу чечимдер жана уникалдуу 3D стиль',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Талдоо жана идея',
    text: 'Бизнесиңиздин максатын, кардарларыңызды жана сайттан күтүлгөн натыйжаны WhatsApp же онлайн жолугушуу аркылуу тактайбыз.',
  },
  {
    step: '02',
    title: 'Дизайн жана структура',
    text: 'Бренд стилге шайкеш макетти, тексттердин логикасын жана мобилдик версиянын көрүнүшүн даярдап, сиз менен макулдашабыз.',
  },
  {
    step: '03',
    title: 'Иштеп чыгуу',
    text: 'Заманбап технологиялар менен тез иштеген, таза жана адаптивдүү сайт же веб-тиркеме түзүп, бардык функцияларын текшеребиз.',
  },
  {
    step: '04',
    title: 'Ишке киргизүү',
    text: 'Долбоорду интернетке жарыялап, Instagram профилиңизге жана WhatsApp агымына туташтырууга жардам беребиз.',
  },
];

export function buildWhatsAppUrl(params: {
  name: string;
  phone: string;
  serviceTitle: string;
  description: string;
  t: (text: string) => string;
}): { url: string; message: string } {
  const {t} = params;
  const lines = [
    t('Саламатсызбы, ELGIZA студиясы!'),
    '',
    `${t('Аты-жөнү')}: ${params.name.trim()}`,
    `${t('Байланыш (WhatsApp/тел)')}: ${params.phone.trim()}`,
    `${t('Керектүү кызмат')}: ${params.serviceTitle}`,
    '',
    t('Долбоор тууралуу:'),
    params.description.trim(),
  ];
  const message = lines.join('\n');
  const encoded = encodeURIComponent(message);
  const digits = STUDIO_CONFIG.whatsappNumber.replace(/\D/g, '');
  const url = digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://api.whatsapp.com/send?text=${encoded}`;

  return {url, message};
}
