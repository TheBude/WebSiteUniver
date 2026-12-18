import React, { useEffect, useState } from 'react';
import HeaderBanner from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import HomeCarousel from './components/home/HomeCarousel';
import QuickServices from './components/home/QuickServices';
import NewsSection from './components/home/NewsSection';
import UniversityStats from './components/home/UniversityStats';
import RectorWelcome from './components/home/RectorWelcome';
import Footer from './components/layout/Footer';
import ScrollReveal from './components/layout/ScrollReveal';

const InnerPage = React.lazy(() => import('./components/pages/InnerPage'));
import SamduFloatingLocationPill from './components/location/SamduFloatingLocationPill';
import SamduChatBot from './components/chat/SamduChatBot';
import SpecialViewArea from './components/accessibility/SpecialViewArea';
import ScreenVoiceReader from './components/accessibility/ScreenVoiceReader';
import UsefulLinks from './components/home/UsefulLinks';
import TechCapabilities from './components/home/TechCapabilities';
import { translate } from './i18n';

// Bosh sahifa ichidagi bo'limlarga olib boruvchi hash'lar (ichki sahifa emas)
const HOME_SECTION_ANCHORS = ['tech-capabilities-section'];

// Noto'g'ri kodlangan hash (masalan "%E0%A4%A") ilovani yiqitmasligi uchun.
function readHash() {
  const raw = window.location.hash.replace(/^#/, '');
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => window.localStorage.getItem('samdu-dark-mode') === 'true');
  const [isVisionMode, setIsVisionMode] = useState(() => window.localStorage.getItem('samdu-vision-mode') === 'true');
  const [visionAppearance, setVisionAppearance] = useState(() => window.localStorage.getItem('samdu-vision-appearance') || 'normal');
  const [visionFontScale, setVisionFontScale] = useState(() => {
    const val = Number(window.localStorage.getItem('samdu-vision-font-scale'));
    // Faqat panelda mavjud oraliq (0–50%) qabul qilinadi
    return Number.isFinite(val) && val >= 0 && val <= 50 ? val : 0;
  });
  const [visionZoomScale, setVisionZoomScale] = useState(() => {
    const val = Number(window.localStorage.getItem('samdu-vision-zoom-scale'));
    // Faqat panelda mavjud oraliq (100–130%) qabul qilinadi
    return Number.isFinite(val) && val >= 100 && val <= 130 ? val : 100;
  });
  const [visionHideImages, setVisionHideImages] = useState(() => window.localStorage.getItem('samdu-vision-hide-images') === 'true');
  const [isVisionToolbarOpen, setIsVisionToolbarOpen] = useState(() => window.localStorage.getItem('samdu-vision-mode') === 'true');
  const [language, setLanguage] = useState(() => {
    const savedLanguage = window.localStorage.getItem('samdu-language');
    return ['uz', 'qr', 'ru', 'en'].includes(savedLanguage) ? savedLanguage : 'uz';
  });

  const [isVoiceReaderActive, setIsVoiceReaderActive] = useState(() => window.localStorage.getItem('samdu-voice-reader') === 'true');
  const [voiceReaderRate, setVoiceReaderRate] = useState(() => {
    const val = Number(window.localStorage.getItem('samdu-voice-rate'));
    return Number.isFinite(val) && val > 0 ? val : 1.0;
  });

  const handleToggleVisionMode = () => {
    setIsVisionMode((prev) => {
      const next = !prev;
      setIsVisionToolbarOpen(next);
      return next;
    });
  };

  const handleToggleVoiceReader = () => {
    setIsVoiceReaderActive((prev) => {
      const next = !prev;
      window.localStorage.setItem('samdu-voice-reader', String(next));
      return next;
    });
  };

  const handleChangeVoiceReaderRate = (newRate) => {
    setVoiceReaderRate(newRate);
    window.localStorage.setItem('samdu-voice-rate', String(newRate));
  };

  const handleTestVoiceReader = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const testPhrases = {
        uz: 'Samarqand davlat universiteti rasmiy veb-saytiga xush kelibsiz! Ovozli suxandon faollashtirildi.',
        qr: 'Samarqand mámleketlik universiteti rásmiy veb-saytına xosh kelipsiz! Dawıslı suxandon belsendilestirildi.',
        ru: 'Добро пожаловать на официальный сайт Самаркандского государственного университета! Голосовой диктор активирован.',
        en: 'Welcome to the official website of Samarkand State University! Voice screen narrator is active.',
      };
      const utterance = new SpeechSynthesisUtterance(testPhrases[language] || testPhrases.uz);
      utterance.lang = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
      utterance.rate = voiceReaderRate;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleResetVisionSettings = () => {
    setVisionAppearance('normal');
    setVisionFontScale(0);
    setVisionZoomScale(100);
    setVisionHideImages(false);
    setIsVoiceReaderActive(false);
    setVoiceReaderRate(1.0);
    window.localStorage.setItem('samdu-voice-reader', 'false');
    window.localStorage.setItem('samdu-voice-rate', '1');
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const [currentHash, setCurrentHash] = useState(() => {
    if (typeof window !== 'undefined') {
      return readHash();
    }
    return '';
  });

  const changeLanguage = (nextLanguage) => {
    window.localStorage.setItem('samdu-language', nextLanguage);
    setLanguage(nextLanguage);
  };

  useEffect(() => {
    document.documentElement.lang = language === 'qr' ? 'kaa' : language;
  }, [language]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark-mode', isDarkMode);
    root.classList.toggle('dark', isDarkMode);
    root.classList.toggle('vision-mode', isVisionMode);

    if (isVisionMode) {
      root.classList.toggle('spc-grayscale', visionAppearance === 'grayscale');
      root.classList.toggle('spc-dark', visionAppearance === 'dark');
      root.classList.toggle('spc-hide-images', visionHideImages);
      root.style.setProperty('--vision-font-scale', String((100 + visionFontScale) / 100));
      root.style.setProperty('--vision-zoom-scale', String(visionZoomScale / 100));
    } else {
      root.classList.remove('spc-grayscale', 'spc-dark', 'spc-hide-images');
      root.style.removeProperty('--vision-font-scale');
      root.style.removeProperty('--vision-zoom-scale');
    }

    window.localStorage.setItem('samdu-dark-mode', String(isDarkMode));
    window.localStorage.setItem('samdu-vision-mode', String(isVisionMode));
    window.localStorage.setItem('samdu-vision-appearance', visionAppearance);
    window.localStorage.setItem('samdu-vision-font-scale', String(visionFontScale));
    window.localStorage.setItem('samdu-vision-zoom-scale', String(visionZoomScale));
    window.localStorage.setItem('samdu-vision-hide-images', String(visionHideImages));
  }, [isDarkMode, isVisionMode, visionAppearance, visionFontScale, visionZoomScale, visionHideImages]);

  // Hash-based SPA routing
  useEffect(() => {
    let previousHash = readHash();
    const handleHashChange = () => {
      const hash = readHash();
      setCurrentHash(hash);
      // Maqola ochilganda/yopilganda sahifa yuqoriga sakramasligi kerak
      const isArticleToggle = hash.startsWith('Yangiliklar/') || previousHash.startsWith('Yangiliklar/');
      previousHash = hash;
      if (!isArticleToggle) window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (targetHash) => {
    window.location.hash = targetHash;
  };

  const handleBackToHome = () => {
    window.location.hash = '';
    setCurrentHash('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceSelect = (service) => {
    const targetMap = {
      'foreign-admission': 'Xorijiy talabalar uchun hujjat topshirish',
      'tutors': 'Tyutorlik faoliyati',
      'e-library': 'Axborot-resurs markazi',
      'erasmus': 'Xalqaro grant-stipendiyalar',
      'hemis-univer': 'Samarqand davlat universiteti “Registrator ofisi”',
      'hemis-talaba': 'Talabalar hayoti',
      'hemis-uz': 'Talabalar hayoti',
      'unilibrary': 'Axborot-resurs markazi',
      'scholarships': 'Stipendiyalar',
      'interactive-services': 'Universitet tuzilmasi',
    };
    const target = targetMap[service.id] || 'Universitet tuzilmasi';
    window.location.hash = target;
  };

  const handleNewsSelect = (news) => {
    window.location.hash = news.id === 'all' ? 'Yangiliklar' : `Yangiliklar/${news.id}`;
  };

  // "#main-content" hash-marshrutlashni buzmasligi uchun fokus qo'lda ko'chiriladi
  const handleSkipToContent = (event) => {
    event.preventDefault();
    document.getElementById('main-content')?.focus();
  };

  const isHomeView = !currentHash || currentHash === 'bosh-sahifa' || currentHash === 'main' || HOME_SECTION_ANCHORS.includes(currentHash);

  // Bosh sahifada sarlavha sayt nomi; ichki sahifalarda InnerPage o'z sarlavhasini qo'yadi
  useEffect(() => {
    if (isHomeView) {
      document.title = translate('Samarqand davlat universiteti', language);
    }
  }, [isHomeView, language]);

  // Qidiruvdan kelgan bo'lim hash'i bo'lsa, bosh sahifada shu bo'limga o'tkaziladi
  useEffect(() => {
    if (!HOME_SECTION_ANCHORS.includes(currentHash)) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(currentHash)?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [currentHash]);

  return (
    <div className="site-shell min-h-screen pl-0 md:pl-16">
      <a href="#main-content" className="skip-link" onClick={handleSkipToContent}>
        {translate('Asosiy mazmunga o‘tish', language)}
      </a>
      <SpecialViewArea
        language={language}
        isOpen={isVisionToolbarOpen}
        onClose={() => setIsVisionToolbarOpen(false)}
        isVisionMode={isVisionMode}
        onToggleVisionMode={handleToggleVisionMode}
        appearance={visionAppearance}
        onChangeAppearance={setVisionAppearance}
        fontScale={visionFontScale}
        onChangeFontScale={setVisionFontScale}
        zoomScale={visionZoomScale}
        onChangeZoomScale={setVisionZoomScale}
        hideImages={visionHideImages}
        onToggleHideImages={() => setVisionHideImages((prev) => !prev)}
        onReset={handleResetVisionSettings}
        isVoiceReaderActive={isVoiceReaderActive}
        onToggleVoiceReader={handleToggleVoiceReader}
        voiceReaderRate={voiceReaderRate}
        onChangeVoiceReaderRate={handleChangeVoiceReaderRate}
        onTestVoiceReader={handleTestVoiceReader}
      />

      <HeaderBanner
        language={language}
        onLanguageChange={changeLanguage}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((mode) => !mode)}
        isVisionMode={isVisionMode}
        onToggleVisionMode={handleToggleVisionMode}
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onOpen={() => setIsSidebarOpen(true)}
        language={language}
        onLanguageChange={changeLanguage}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((mode) => !mode)}
        isVisionMode={isVisionMode}
        onToggleVisionMode={handleToggleVisionMode}
      />

      <main id="main-content" tabIndex={-1} className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-8 focus:outline-none">
        {/* Test va a11y uchun bosh sahifa sarlavhasi */}
        <h1 className="sr-only">{translate('Bosh sahifa', language)}</h1>

        {isHomeView ? (
          <>
            {/* 1. Asosiy slayd */}
            <ScrollReveal animation="fade-up">
              <HomeCarousel language={language} />
            </ScrollReveal>

            {/* 2. Tezkor interaktiv xizmatlar paneli (Hemis, Erasmus, Kutubxona va boshqalar) */}
            <ScrollReveal animation="fade-up" delay={60}>
              <QuickServices language={language} onServiceClick={handleServiceSelect} />
            </ScrollReveal>

            {/* 3. Raqamlarda SamDU (Talabalar, professorlar, reyting, fakultetlar) */}
            <ScrollReveal animation="fade-up">
              <UniversityStats language={language} />
            </ScrollReveal>

            {/* 4. So‘nggi yangiliklar va e’lonlar bo'limi */}
            <ScrollReveal animation="fade-up">
              <NewsSection language={language} onNewsClick={handleNewsSelect} />
            </ScrollReveal>

            {/* 5. Rektor murojaati va ilmiy salohiyat bloki */}
            <ScrollReveal animation="zoom-in">
              <RectorWelcome language={language} onNavigate={handleNavigate} />
            </ScrollReveal>

            {/* 6. Foydali saytlar va manbalar (gov.uz, edu.uz, ziyonet.uz, lex.uz, uza.uz, my.gov.uz) */}
            <ScrollReveal animation="fade-up">
              <UsefulLinks language={language} />
            </ScrollReveal>

            {/* 7. Texnologik imkoniyatlar */}
            <ScrollReveal animation="fade-up">
              <TechCapabilities language={language} onNavigate={handleNavigate} />
            </ScrollReveal>
          </>
        ) : (
          /* To'liq SPA ichki sahifa ko'rinishi */
          <React.Suspense
            fallback={
              <div className="samdu-inner-page-container py-24 text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]" role="status">
                  <span className="sr-only">Yuklanmoqda...</span>
                </div>
              </div>
            }
          >
            <InnerPage
              pageIdentifier={currentHash}
              language={language}
              onBack={handleBackToHome}
              onNavigate={handleNavigate}
            />
          </React.Suspense>
        )}
      </main>

      {/* 6. Rasmiy Footer */}
      <ScrollReveal animation="fade-up">
        <Footer language={language} onNavigate={handleNavigate} />
      </ScrollReveal>

      {/* SamDU Lokatsiyasi tezkor suzuvchi indikatori */}
      <SamduFloatingLocationPill language={language} />

      {/* SamDU AI Maslahatchi ChatBot */}
      <SamduChatBot language={language} onNavigate={handleNavigate} />

      {/* Ko'zi ojizlar uchun ovozli ekran suxandoni */}
      <ScreenVoiceReader
        language={language}
        isActive={isVoiceReaderActive}
        onToggle={handleToggleVoiceReader}
        rate={voiceReaderRate}
        onChangeRate={handleChangeVoiceReaderRate}
      />
    </div>
  );
}
