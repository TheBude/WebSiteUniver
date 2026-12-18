import React from 'react';
import './TechCapabilities.css';

/**
 * Samarqand davlat universiteti (SamDU)
 * "Texnologik imkoniyatlar va afzalliklar" komponenti.
 * Saytning HIMOYA, SUN'IY INTELLEKT, MAXSUS IMKONIYATLAR, HEMIS, 
 * INTERAKTIV XARITA, TILLAR, QIDIRUV VA TEZLIK kabi HAQIQIY afzalliklarini ifodalaydi.
 * Saytning umumiy dizayni, ranglari va animatsiyalari bilan 100% uyg'unlashgan.
 */

const sectionContent = {
  badge: {
    uz: 'PORTALNING ILG‘OR AFZALLIKLARI',
    qr: 'PORTALDIŃ ILǴAR ABZALLIQLARI',
    ru: 'ПЕРЕДОВЫЕ ПРЕИМУЩЕСТВА ПОРТАЛА',
    en: 'ADVANCED PORTAL ADVANTAGES',
  },
  title: {
    uz: 'Texnologik imkoniyatlar va afzalliklar',
    qr: 'Texnologiyalıq imkaniyatlar hám abzallıqlar',
    ru: 'Технологические возможности и преимущества',
    en: 'Technological Capabilities and Advantages',
  },
  subtitle: {
    uz: 'Samarqand davlat universiteti rasmiy platformasining ta’lim jarayoni, qulaylik va axborot shaffofligini ta’minlovchi zamonaviy raqamli afzalliklari.',
    qr: 'Samarqand mámleketlik universiteti rasmiy platformasınıń bilimlendiriw procesi, qolaylıq hám málimleme ashıqlıǵın támiyinlewshi zamanagóy sanlı abzallıqları.',
    ru: 'Современные цифровые преимущества официальной платформы СамГУ, обеспечивающие удобство, прозрачность информации и образовательный процесс.',
    en: 'Modern digital advantages of the Samarkand State University official platform, ensuring educational efficiency, accessibility, and transparency.',
  },
};

const capabilitiesData = [
  {
    id: 'ai-chatbot',
    gradientBg: 'from-emerald-500 to-teal-600',
    iconShadow: 'shadow-emerald-500/25',
    actionType: 'chat',
    icon: (
      // Sun'iy intellekt / AI bot piktogrammasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
        <rect x="4" y="8" width="16" height="12" rx="4" />
        <circle cx="9" cy="13" r="1.5" fill="currentColor" />
        <circle cx="15" cy="13" r="1.5" fill="currentColor" />
        <path d="M9 17h6" />
        <line x1="2" y1="14" x2="4" y2="14" />
        <line x1="20" y1="14" x2="22" y2="14" />
      </svg>
    ),
    title: {
      uz: 'SamDU AI Maslahatchi',
      qr: 'SamDU AI Máslahátshisi',
      ru: 'AI-Консультант СамГУ',
      en: 'SamSU AI Advisor',
    },
    desc: {
      uz: 'Qabul 2026, fakultetlar, kontrakt va stipendiyalar bo‘yicha 4 tilda 24/7 tezkor sun’iy intellekt javoblari.',
      qr: 'Qabıllaw 2026, fakultetler, kontrakt hám stipendiyalar boyınsha 4 tilde 24/7 tezkor AI juwapları.',
      ru: 'Круглосуточный AI-ассистент на 4 языках по вопросам приёма 2026, факультетов, контрактов и стипендий.',
      en: '24/7 intelligent AI assistant across 4 languages for Admissions 2026, faculties, and university life.',
    },
    actionText: {
      uz: 'Chatni ochish',
      qr: 'Chattı ashıw',
      ru: 'Открыть чат',
      en: 'Open Chat',
    },
  },
  {
    id: 'vision-mode',
    gradientBg: 'from-amber-500 to-yellow-600',
    iconShadow: 'shadow-amber-500/25',
    actionType: 'vision',
    icon: (
      // Maxsus imkoniyatlar / Ko'rish qobiliyati
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="6" cy="14" r="4" />
        <circle cx="18" cy="14" r="4" />
        <path d="M10 14h4" />
        <path d="M2 14l3.5-7.5h13L22 14" />
      </svg>
    ),
    title: {
      uz: 'Maxsus imkoniyatlar rejimi',
      qr: 'Arnawlı imkaniyatlar rejimi',
      ru: 'Специальные возможности',
      en: 'Accessibility (Vision Mode)',
    },
    desc: {
      uz: 'Ko‘zi ojizlar va zaif ko‘ruvchilar uchun oq-qora, yuqori kontrastli invert, shrift (+50%) va sahifa masshtabi (130%).',
      qr: 'Kózi ázizler ushın aq-qara, joqarı kontrastlı invert, shrift (+50%) hám bet masshtabı (130%).',
      ru: 'Режимы для слабовидящих: черно-белый, инверсный контраст, масштабирование шрифта (+50%) и страницы (130%).',
      en: 'Accessibility suite: grayscale, high-contrast dark invert, font zoom (+50%), and page scaling (130%).',
    },
    actionText: {
      uz: 'Panelni ochish',
      qr: 'Paneldi ashıw',
      ru: 'Открыть настройки',
      en: 'Open Settings',
    },
  },
  {
    id: 'interactive-map',
    gradientBg: 'from-blue-600 to-cyan-500',
    iconShadow: 'shadow-blue-500/25',
    actionType: 'map',
    icon: (
      // Geolokatsiya va xarita piktogrammasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: {
      uz: 'Interaktiv SamDU xaritasi',
      qr: 'Interaktiv SamDU kartası',
      ru: 'Интерактивная карта СамГУ',
      en: 'Interactive Campus Map',
    },
    desc: {
      uz: 'Universitet bosh binosi va filiallarining Google Maps, OpenStreetMap va Yandex orqali qulay navigatsiyasi.',
      qr: 'Universitet bas imaratı hám filiallarınıń Google Maps, OSM hám Yandex arqalı navigaciyası.',
      ru: 'Интерактивная навигация по главному корпусу и институтам через Google Maps, OSM и Яндекс.Карты с маршрутами.',
      en: 'Interactive map of the main campus and institutes with Google Maps, OSM, and Yandex route navigation.',
    },
    actionText: {
      uz: 'Xaritani ko‘rish',
      qr: 'Kartanı kóriw',
      ru: 'Посмотреть карту',
      en: 'View Map',
    },
  },
  {
    id: 'languages-4',
    gradientBg: 'from-purple-600 to-indigo-500',
    iconShadow: 'shadow-purple-500/25',
    actionType: 'language',
    icon: (
      // Globus / Ko'p tillilik piktogrammasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: {
      uz: '4 ta to‘liq rasmiy til',
      qr: '4 tolıq rasmiy til',
      ru: '4 официальных языка',
      en: '4 Official Languages',
    },
    desc: {
      uz: 'O‘zbekcha, Qoraqalpoqcha, Ruscha va Inglizcha tillarida 172 dan ortiq sahifa va yangiliklarning sinxron tarjimasi.',
      qr: 'Ózbekshe, Qaraqalpaqsha, Russha hám Inglisshe tillerinde 172-den artıq bet hám jańalıqlar awdarması.',
      ru: 'Полный синхронный перевод более 172 страниц и новостей на узбекском, каракалпакском, русском и английском.',
      en: 'Complete localized experience across 172+ pages in Uzbek, Karakalpak, Russian, and English.',
    },
    actionText: {
      uz: 'Tilni tanlash',
      qr: 'Tildi tańlaw',
      ru: 'Выбрать язык',
      en: 'Select Language',
    },
  },
  {
    id: 'instant-search',
    gradientBg: 'from-sky-500 to-blue-600',
    iconShadow: 'shadow-sky-500/25',
    actionType: 'search',
    icon: (
      // Tezkor qidiruv piktogrammasi
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
    title: {
      uz: 'Aqlli ichki qidiruv',
      qr: 'Aqıllı ishki izlew',
      ru: 'Мгновенный поиск по сайту',
      en: 'Instant Site Search',
    },
    desc: {
      uz: 'Fakultetlar, kafedralar, ilmiy markazlar va xizmatlarni real vaqtda harflar bo‘yicha zumda topuvchi tizim.',
      qr: 'Fakultetler, kafedralar, ilimiy oraylar hám xızmetlerdi real waqıtta háripler boyınsha tez tabıw sisteması.',
      ru: 'Быстрый поиск факультетов, кафедр, научных центров и документов прямо во время ввода запроса.',
      en: 'Real-time indexed search finding faculties, departments, research centers, and services as you type.',
    },
    actionText: {
      uz: 'Qidirish',
      qr: 'Izlew',
      ru: 'Искать',
      en: 'Search',
    },
  },
  {
    id: 'hemis-services',
    gradientBg: 'from-teal-500 to-emerald-500',
    iconShadow: 'shadow-teal-500/25',
    actionType: 'services',
    icon: (
      // HEMIS va ta'lim portallari
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    title: {
      uz: 'HEMIS va tezkor xizmatlar',
      qr: 'HEMIS hám tezkor xızmetler',
      ru: 'HEMIS и интерактивные сервисы',
      en: 'HEMIS & Quick Services',
    },
    desc: {
      uz: 'HEMIS OTM va Talaba portallari, Unilibrary elektron kutubxonasi va Erasmus+ xalqaro dasturlariga yagona kirish.',
      qr: 'HEMIS OTM hám Student portalları, Unilibrary elektron kitapxanası hám Erasmus+ baǵdarlamalarına kiriw.',
      ru: 'Прямой доступ к системам HEMIS OTM и Talaba, библиотеке Unilibrary и программам Erasmus+.',
      en: 'One-click access to HEMIS University and Student portals, Unilibrary e-resources, and Erasmus+ programs.',
    },
    actionText: {
      uz: 'Xizmatlarga o‘tish',
      qr: 'Xızmetlerge ótiw',
      ru: 'Перейти к сервисам',
      en: 'Explore Services',
    },
  },
  {
    id: 'scholarship-calc',
    gradientBg: 'from-orange-500 to-amber-500',
    iconShadow: 'shadow-orange-500/25',
    actionType: 'scholarship',
    icon: (
      // Kalkulyator va stipendiya
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="2" width="16" height="20" rx="3" />
        <line x1="8" y1="6" x2="16" y2="6" strokeWidth="2" />
        <line x1="8" y1="11" x2="8.01" y2="11" strokeWidth="3" />
        <line x1="12" y1="11" x2="12.01" y2="11" strokeWidth="3" />
        <line x1="16" y1="11" x2="16.01" y2="11" strokeWidth="3" />
        <line x1="8" y1="15" x2="8.01" y2="15" strokeWidth="3" />
        <line x1="12" y1="15" x2="12.01" y2="15" strokeWidth="3" />
        <line x1="16" y1="15" x2="16.01" y2="15" strokeWidth="3" />
      </svg>
    ),
    title: {
      uz: 'Stipendiya kalkulyatori',
      qr: 'Stipendiya kalkulyatorı',
      ru: 'Калькулятор стипендий',
      en: 'Scholarship Calculator',
    },
    desc: {
      uz: 'Talabalar uchun stipendiya miqdorlari (517 880 so‘m), fan nomli va Prezident stipendiyalarini interaktiv hisoblash.',
      qr: 'Studentler ushın stipendiya muǵdarları, atawlı hám Prezident stipendiyaların interaktiv esaplaw.',
      ru: 'Интерактивный расчёт базовых (517 880 сум), именных и Президентских стипендий для студентов.',
      en: 'Interactive calculator for base scholarships (517,880 UZS), named awards, and Presidential stipends.',
    },
    actionText: {
      uz: 'Hisoblash',
      qr: 'Esaplaw',
      ru: 'Рассчитать',
      en: 'Calculate',
    },
  },
  {
    id: 'speed-spa',
    gradientBg: 'from-rose-500 to-pink-600',
    iconShadow: 'shadow-rose-500/25',
    actionType: 'speed',
    icon: (
      // Raketa / Yuqori tezlik
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4.5c1.62-1.62 5-2.5 5-2.5" />
        <path d="M15 15v5s3.03-.55 4.5-2c1.62-1.62 2.5-5 2.5-5" />
      </svg>
    ),
    title: {
      uz: 'Tezyurar SPA va optimallashuv',
      qr: 'Tezyurar SPA hám optimallasıw',
      ru: 'Быстродействующая SPA-архитектура',
      en: 'High-Speed SPA Engine',
    },
    desc: {
      uz: 'Vite 8 va React 19 asosida bo‘lingan modullar, lazy-loading va tizimli kesh — sahifalar bir zumda ochiladi.',
      qr: 'Vite 8 hám React 19 tiykarında bólip júkleniw, lazy-loading hám kesh — betler bir demde ashıladı.',
      ru: 'Архитектура на Vite 8 и React 19 с разделением чанков, lazy-loading и умным кэшированием без задержек.',
      en: 'Built on Vite 8 & React 19 with code splitting, lazy loading, and intelligent caching for 0ms transitions.',
    },
    actionText: {
      uz: 'Batafsil',
      qr: 'Tolıǵıraq',
      ru: 'Подробнее',
      en: 'Learn More',
    },
  },
];

export default function TechCapabilities({ language = 'uz', onNavigate }) {
  const badge = sectionContent.badge[language] || sectionContent.badge.uz;
  const title = sectionContent.title[language] || sectionContent.title.uz;
  const subtitle = sectionContent.subtitle[language] || sectionContent.subtitle.uz;

  const handleAction = (item) => {
    switch (item.actionType) {
      case 'chat': {
        const chatTrigger = document.querySelector('.samdu-chat-trigger-btn');
        if (chatTrigger) chatTrigger.click();
        break;
      }
      case 'vision': {
        const visionBtn = document.querySelector('button[aria-label="Ko‘zi ojizlar uchun rejim"]') ||
                          document.querySelector('.samdu-special-pill');
        if (visionBtn) visionBtn.click();
        break;
      }
      case 'map': {
        const mapEl = document.getElementById('samdu-location-map-widget');
        if (mapEl) {
          mapEl.scrollIntoView({ behavior: 'smooth' });
        } else if (onNavigate) {
          onNavigate('Aloqa');
        }
        break;
      }
      case 'language': {
        const langBtn = document.querySelector('button[aria-label*="Til"], button[title*="Til"]') ||
                        document.querySelector('.language-switcher-btn');
        if (langBtn) langBtn.click();
        break;
      }
      case 'search': {
        const searchBtn = document.querySelector('.site-search button');
        if (searchBtn) searchBtn.click();
        break;
      }
      case 'services': {
        const servicesEl = document.querySelector('.samdu-services-panel');
        if (servicesEl) {
          servicesEl.scrollIntoView({ behavior: 'smooth' });
        } else if (onNavigate) {
          onNavigate('Universitet tuzilmasi');
        }
        break;
      }
      case 'scholarship': {
        if (onNavigate) {
          onNavigate('Stipendiyalar');
        } else {
          window.location.hash = 'Stipendiyalar';
        }
        break;
      }
      case 'speed':
      default: {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      }
    }
  };

  return (
    <section
      id="tech-capabilities-section"
      aria-labelledby="tech-capabilities-title"
      className="samdu-tech-section"
    >
      {/* Sarlavha va Badge bloki (UsefulLinks uslubida mukammal uyg'unlashgan) */}
      <div className="mb-8 flex flex-col items-center text-center sm:mb-10">
        <div className="samdu-tech-badge mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 dark:bg-sky-500/15 dark:text-sky-300">
          <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>{badge}</span>
        </div>

        <h2
          id="tech-capabilities-title"
          className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl"
        >
          {title}
        </h2>
        <div className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-sky-400 to-blue-600" />
        <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-2xl text-center leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* 4x2 Grid (Kompyuterda 4 ta, Planshetda 2 ta, Mobilda 1 ta) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
        {capabilitiesData.map((item) => {
          const cardTitle = item.title[language] || item.title.uz;
          const cardDesc = item.desc[language] || item.desc.uz;
          const actionLabel = item.actionText[language] || item.actionText.uz;

          return (
            <div
              key={item.id}
              className="samdu-tech-card group cursor-pointer"
              tabIndex={0}
              role="button"
              onClick={() => handleAction(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleAction(item);
                }
              }}
              aria-label={`${cardTitle} — ${actionLabel}`}
            >
              {/* Ikonka bloki */}
              <div className={`samdu-tech-icon-wrap bg-gradient-to-tr ${item.gradientBg} ${item.iconShadow}`}>
                {item.icon}
              </div>

              {/* Matnlar */}
              <h3 className="samdu-tech-card-title">
                {cardTitle}
              </h3>
              <p className="samdu-tech-card-desc">
                {cardDesc}
              </p>

              {/* Interaktiv harakat ssilka qatori */}
              <div className="samdu-tech-card-action">
                <span>{actionLabel}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="samdu-tech-action-arrow" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
