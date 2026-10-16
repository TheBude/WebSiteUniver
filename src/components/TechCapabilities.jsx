import React from 'react';
import './TechCapabilities.css';

/**
 * Samarqand davlat universiteti (SamDU)
 * "Texnologik imkoniyatlar" komponenti.
 * Saytning xavfsizligi, tezligi, SEO, moslashuvchanlik va ma'lumotlar bazasi imkoniyatlarini ifodalaydi.
 * 4 tilda (uz, qr, ru, en), Tungi rejim va Maxsus ko'rish rejimida to'liq ishlaydi.
 */

const sectionContent = {
  title: {
    uz: 'Texnologik imkoniyatlar',
    qr: 'Texnologiyalıq imkaniyatlar',
    ru: 'Технологические возможности',
    en: 'Technological Capabilities',
  },
  subtitle: {
    uz: 'Saytning xavfsizligi, yuklanish tezligi va qidiruv tizimlarida yuqori o‘rinlarga chiqishini ta’minlash uchun qo‘llanilgan ilg‘or yechimlar.',
    qr: 'Sayttıń qáwipsizligi, júkleniw tezligi hám izlew sistemalarında joqarı orınlarǵa shıǵıwın támiyinlew ushın qollanılǵan ilǵar sheshimler.',
    ru: 'Передовые решения, примененные для обеспечения безопасности, высокой скорости загрузки и оптимизации сайта в поисковых системах.',
    en: 'Advanced solutions implemented to ensure website security, lightning-fast load times, and top search engine rankings.',
  },
};

const capabilitiesData = [
  {
    id: 'security',
    iconBg: 'bg-emerald-500',
    icon: (
      // Qalqon / Xavfsizlik belgisi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: {
      uz: 'Yuqori xavfsizlik',
      qr: 'Joqarı qáwipsizlik',
      ru: 'Высокая безопасность',
      en: 'High Security',
    },
    desc: {
      uz: 'Sayt va ma’lumotlar himoyasi uchun ilg‘or yechimlar — tizim xavfsizligi to‘liq kafolatlangan.',
      qr: 'Sayt hám maǵlıwmatlar qorǵawı ushın ilǵar sheshimler — sistema qáwipsizligi tolıq kepillengen.',
      ru: 'Передовые решения для защиты сайта и данных — безопасность системы полностью гарантирована.',
      en: 'Advanced solutions for site and data protection — complete system security guaranteed.',
    },
  },
  {
    id: 'ssr-speed',
    iconBg: 'bg-amber-500',
    icon: (
      // Chaqmoq / Tezlik belgisi
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: {
      uz: 'O‘ta tez yuklanish (SSR)',
      qr: 'Oǵada tez júkleniw (SSR)',
      ru: 'Сверхбыстрая загрузка (SSR)',
      en: 'Ultra-Fast Loading (SSR)',
    },
    desc: {
      uz: 'Zamonaviy freymvorkning Server Side Rendering xususiyati sahifalarni brauzerda bir zumda ochadi.',
      qr: 'Zamanagóy freymvorktiń Server Side Rendering ózgesheligi betlerdi brauzerde bir demde ashadi.',
      ru: 'Возможности Server Side Rendering современного фреймворка мгновенно открывают страницы в браузере.',
      en: 'Modern framework Server Side Rendering features load pages instantly in the browser.',
    },
  },
  {
    id: 'seo',
    iconBg: 'bg-blue-500',
    icon: (
      // Yuqoriga o'suvchi grafik / SEO
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
    title: {
      uz: 'SEO optimizatsiya',
      qr: 'SEO optimallastırıw',
      ru: 'SEO оптимизация',
      en: 'SEO Optimization',
    },
    desc: {
      uz: 'Dinamik Meta teglar avtomatik generatsiyasi — Google va Yandex\'da yuqori o‘rin, Webometrics reytingi.',
      qr: 'Dinamikalıq Meta tegler avtomatikalıq generaciyası — Google hám Yandex\'ta joqarı orın, Webometrics reytingi.',
      ru: 'Автоматическая генерация динамических метатегов — высокие позиции в Google и Яндекс, рейтинг Webometrics.',
      en: 'Automated dynamic meta tags generation — high rankings on Google and Yandex, Webometrics rating.',
    },
  },
  {
    id: 'database',
    iconBg: 'bg-rose-500',
    icon: (
      // Server / Ma'lumotlar bazasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="5" rx="2" />
        <line x1="6" y1="5.5" x2="6.01" y2="5.5" strokeWidth="3" />
        <line x1="10" y1="5.5" x2="18" y2="5.5" />
        <rect x="2" y="10" width="20" height="5" rx="2" />
        <line x1="6" y1="12.5" x2="6.01" y2="12.5" strokeWidth="3" />
        <line x1="10" y1="12.5" x2="18" y2="12.5" />
        <rect x="2" y="17" width="20" height="5" rx="2" />
        <line x1="6" y1="19.5" x2="6.01" y2="19.5" strokeWidth="3" />
        <line x1="10" y1="19.5" x2="18" y2="19.5" />
      </svg>
    ),
    title: {
      uz: 'Kuchli ma\'lumotlar bazasi',
      qr: 'Kúshli maǵlıwmatlar bazası',
      ru: 'Мощная база данных',
      en: 'Robust Database',
    },
    desc: {
      uz: 'Ma’lumotlarni qayta ishlash va saqlash uchun yuqori unumdor texnologiyalar qo‘llanildi.',
      qr: 'Maǵlıwmatlardı qayta islew hám saqlaw ushın joqarı ónimdarlı texnologiyalar qollanıldı.',
      ru: 'Применены высокопроизводительные технологии для обработки и надежного хранения данных.',
      en: 'High-performance technologies utilized for data processing and reliable storage.',
    },
  },
  {
    id: 'responsive',
    iconBg: 'bg-purple-600',
    icon: (
      // Noutbuk va smartfon / Moslashuvchanlik
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="4" width="13" height="10" rx="1.5" />
        <rect x="13" y="8" width="9" height="12" rx="1.5" />
        <line x1="17.5" y1="17" x2="17.51" y2="17" strokeWidth="2.5" />
        <line x1="2" y1="14" x2="15" y2="14" />
      </svg>
    ),
    title: {
      uz: 'To‘liq moslashuvchanlik',
      qr: 'Tolıq beyimlesiwshenlik',
      ru: 'Полная адаптивность',
      en: 'Full Responsiveness',
    },
    desc: {
      uz: 'Mobil, planshet va noutbukka avtomatik moslashuvchi (responsive) zamonaviy interfeys.',
      qr: 'Mobil, planshet hám noutbukke avtomatikalıq beyimlesiwshi (responsive) zamanagóy interfeys.',
      ru: 'Современный адаптивный (responsive) интерфейс для смартфонов, планшетов и ноутбуков.',
      en: 'Modern adaptive (responsive) interface tailored automatically for mobile, tablet, and desktop.',
    },
  },
  {
    id: 'dynamic-panel',
    iconBg: 'bg-teal-500',
    icon: (
      // Karnay / E'lonlar va yangiliklar
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 5L6 9H2v6h4l5 4V5z" />
        <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      </svg>
    ),
    title: {
      uz: 'Dinamik axborot paneli',
      qr: 'Dinamikalıq málimleme paneli',
      ru: 'Динамическая инфопанель',
      en: 'Dynamic Info Panel',
    },
    desc: {
      uz: 'Yangiliklar va e’lonlar markazlashgan, xronologik tartibda — real vaqtda yangilanadi.',
      qr: 'Jańalıqlar hám daǵazalar oraylasqan, xronologiyalıq tártipte — real waqıtta jańalanadı.',
      ru: 'Централизованные новости и объявления в хронологическом порядке — обновление в реальном времени.',
      en: 'Centralized news and announcements in chronological order — updated in real time.',
    },
  },
  {
    id: 'speed',
    iconBg: 'bg-orange-500',
    icon: (
      // Spidometr / Tezlik optimizatsiyasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-7.07 17.07" />
        <path d="M19.07 4.93A10 10 0 0 1 22 12" />
        <circle cx="12" cy="12" r="2" />
        <path d="M13.41 10.59L17 7" />
        <line x1="2" y1="12" x2="4" y2="12" />
        <line x1="12" y1="2" x2="12" y2="4" />
      </svg>
    ),
    title: {
      uz: 'Tezlik optimizatsiyasi',
      qr: 'Tezlik optimallastırıwı',
      ru: 'Оптимизация скорости',
      en: 'Speed Optimization',
    },
    desc: {
      uz: 'Rasmlar optimallashtirildi va tizimli keshlashtirish qo‘llanildi — yuklanish vaqti minimal.',
      qr: 'Súwretler optimallastırıldı hám sistemalı keshlew qollanıldı — júkleniw waqtı minimal.',
      ru: 'Оптимизированы изображения и применено системное кэширование — минимальное время загрузки.',
      en: 'Images optimized and structured caching implemented — minimal page load time.',
    },
  },
  {
    id: 'management',
    iconBg: 'bg-blue-600',
    icon: (
      // Xavfsiz boshqaruv / Qulf va himoya
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <rect x="9" y="11" width="6" height="5" rx="1" />
        <path d="M10 11V9a2 2 0 0 1 4 0v2" />
      </svg>
    ),
    title: {
      uz: 'Xavfsiz boshqaruv',
      qr: 'Qáwipsiz basqarıw',
      ru: 'Безопасное управление',
      en: 'Secure Management',
    },
    desc: {
      uz: 'Xodimlar, rahbariyat va professor-o‘qituvchilar ma’lumotlarini tartibli, ishonchli saqlash.',
      qr: 'Xızmetkerler, basshılıq hám professor-oqıtıwshılar maǵlıwmatların tártipli, isenimli saqlaw.',
      ru: 'Упорядоченное и надежное хранение данных сотрудников, руководства и профессорско-преподавательского состава.',
      en: 'Orderly and secure storage of personnel, leadership, and faculty data.',
    },
  },
];

export default function TechCapabilities({ language = 'uz' }) {
  const title = sectionContent.title[language] || sectionContent.title.uz;
  const subtitle = sectionContent.subtitle[language] || sectionContent.subtitle.uz;

  return (
    <section
      id="tech-capabilities-section"
      aria-labelledby="tech-capabilities-title"
      className="samdu-tech-section"
    >
      <div className="samdu-tech-container">
        {/* Sarlavha va Tavsif */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 lg:mb-12">
          <h2
            id="tech-capabilities-title"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight mb-3 sm:mb-4"
          >
            {title}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-blue-100/80 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* 4x2 Grid (Kompyuterda 4 ta, Planshetda 2 ta, Mobilda 1 ta) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {capabilitiesData.map((item) => {
            const cardTitle = item.title[language] || item.title.uz;
            const cardDesc = item.desc[language] || item.desc.uz;

            return (
              <article
                key={item.id}
                className="samdu-tech-card group"
                tabIndex={0}
                aria-label={cardTitle}
              >
                <div className={`samdu-tech-icon-wrap ${item.iconBg}`}>
                  {item.icon}
                </div>
                <h3 className="samdu-tech-card-title">
                  {cardTitle}
                </h3>
                <p className="samdu-tech-card-desc">
                  {cardDesc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
