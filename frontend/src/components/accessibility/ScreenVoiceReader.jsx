import React, { useEffect, useRef, useState, useCallback } from 'react';
import { translate } from '../../i18n';
import './ScreenVoiceReader.css';

/**
 * SamDU Ko'rish qobiliyati cheklanganlar uchun Screen Voice Reader (Ekran Suxandoni).
 * 
 * Imkoniyatlari:
 * 1. Sichqoncha kursori qaysi matn, havola, tugma yoki rasm ustiga borsa, avtomatik ravshan ajratadi (target outline).
 * 2. 200ms debounce bilan kontekstli ovoz chiqarib o'qib beradi (Havola, Tugma, Sarlavha, Rasm prefikslari bilan).
 * 3. 4 ta tilda ishlaydi (uz, qr, ru, en).
 * 4. Klaviaturada Tab/Fokus va Escape (darhol jim qilish), Alt+V (yoqish/o'chirish) tugmalarini qo'llab-quvvatlaydi.
 */
export default function ScreenVoiceReader({
  language = 'uz',
  isActive = false,
  onToggle,
  rate = 1.0,
  onChangeRate,
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentText, setCurrentText] = useState('');
  const lastElementRef = useRef(null);
  const timerRef = useRef(null);
  const currentUtteranceRef = useRef(null);

  const t = useCallback((key) => translate(key, language), [language]);

  // Nutqni to'xtatish (Cancel / Stop)
  const handleStopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setCurrentText('');
    if (lastElementRef.current) {
      lastElementRef.current.classList.remove('samdu-screen-reader-target');
      lastElementRef.current = null;
    }
  }, []);

  // Matnni ovoz chiqarib o'qish (Speak)
  const speakText = useCallback(
    (textToSpeak) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window) || !textToSpeak) {
        return;
      }

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      currentUtteranceRef.current = utterance;

      // Tilni tanlash
      if (language === 'ru') {
        utterance.lang = 'ru-RU';
      } else if (language === 'en') {
        utterance.lang = 'en-US';
      } else {
        utterance.lang = 'uz-UZ';
      }

      // O'rnatilgan mos ovozni topish
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const langPrefix = utterance.lang.slice(0, 2).toLowerCase();
        const matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));
        if (matchedVoice) {
          utterance.voice = matchedVoice;
        }
      }

      utterance.rate = rate;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setCurrentText(textToSpeak);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [language, rate]
  );

  // Elementdan toza va mazmunli matn ajratib olish
  const extractSemanticText = useCallback(
    (el) => {
      if (!el || !(el instanceof HTMLElement)) return null;

      // Maxsus panellar yoki ichki boshqaruv elementlarini e'tiborsiz qoldirish
      if (
        el.closest('.samdu-screen-reader-hud') ||
        el.closest('.spc-panel-preserve') ||
        el.getAttribute('data-no-screen-reader') === 'true'
      ) {
        return null;
      }

      // 1. Rasm (Image)
      if (el.tagName.toLowerCase() === 'img') {
        const altText = el.getAttribute('alt') || el.getAttribute('aria-label') || t('Tasvir');
        return `${t('Rasm')}: ${altText}`;
      }

      // 2. Havola (Link)
      const linkEl = el.closest('a');
      if (linkEl && !linkEl.closest('.samdu-screen-reader-hud')) {
        const rawText = linkEl.getAttribute('aria-label') || linkEl.innerText || linkEl.title || '';
        const clean = rawText.trim();
        if (clean) return `${t('Havola')}: ${clean.slice(0, 180)}`;
      }

      // 3. Tugma (Button)
      const btnEl = el.closest('button, [role="button"]');
      if (btnEl && !btnEl.closest('.samdu-screen-reader-hud')) {
        const rawText = btnEl.getAttribute('aria-label') || btnEl.innerText || btnEl.title || '';
        const clean = rawText.trim();
        if (clean) return `${t('Tugma')}: ${clean.slice(0, 180)}`;
      }

      // 4. Sarlavhalar (h1 - h6)
      const headingEl = el.closest('h1, h2, h3, h4, h5, h6');
      if (headingEl) {
        const clean = headingEl.innerText.trim();
        if (clean) return `${t('Sarlavha')}: ${clean.slice(0, 200)}`;
      }

      // 5. Kiritish maydonlari (Input, Textarea, Select)
      if (['input', 'textarea', 'select'].includes(el.tagName.toLowerCase())) {
        const placeholder =
          el.getAttribute('placeholder') ||
          el.getAttribute('aria-label') ||
          el.getAttribute('title') ||
          el.name ||
          '';
        return `${t('Kiritish maydoni')}: ${placeholder}`;
      }

      // 6. Oddiy matn elementlari (p, li, span, blockquote, dt, dd, td, th)
      const meaningfulBlock = el.closest('p, li, blockquote, dt, dd, td, th, label, summary, figcaption');
      const target = meaningfulBlock || el;
      const text = target.innerText?.trim() || target.textContent?.trim() || '';

      if (text && text.length > 1 && !/^[\s.,:;!?()[\]{}"'-]+$/.test(text)) {
        // Matn hajmini me'yorida cheklash (uzun sahifani bitta blok deb o'qib ketmasligi uchun)
        return text.slice(0, 220);
      }

      return null;
    },
    [t]
  );

  // Kursor va Fokus hodisalarini kuzatish
  useEffect(() => {
    if (!isActive) {
      handleStopSpeech();
      return;
    }

    const handleInspectElement = (event) => {
      const target = event.target;
      if (!target || !(target instanceof HTMLElement)) return;

      // Ichki HUD yoki maxsus panel bo'lsa tegmang
      if (target.closest('.samdu-screen-reader-hud')) return;

      const semanticText = extractSemanticText(target);
      if (!semanticText) return;

      const highlightTarget =
        target.closest('a, button, [role="button"], h1, h2, h3, h4, h5, h6, p, li, img') || target;

      // Avvalgi elementdan chegarani olib tashlash
      if (lastElementRef.current && lastElementRef.current !== highlightTarget) {
        lastElementRef.current.classList.remove('samdu-screen-reader-target');
      }

      // Yangi elementga ramka qo'shish
      highlightTarget.classList.add('samdu-screen-reader-target');
      lastElementRef.current = highlightTarget;

      // 200ms kechikish (debounce)
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        speakText(semanticText);
      }, 200);
    };

    // Mobil sensorli ekranlar (Smartfonlar) uchun Touch-Exploration
    const handleTouchExplore = (event) => {
      if (!event.touches || event.touches.length === 0) return;
      const touch = event.touches[0];
      if (typeof document.elementFromPoint !== 'function') return;
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      if (!target || !(target instanceof HTMLElement)) return;

      if (target.closest('.samdu-screen-reader-hud') || target.closest('.samdu-chat-window')) return;

      const semanticText = extractSemanticText(target);
      if (!semanticText) return;

      const highlightTarget =
        target.closest('a, button, [role="button"], h1, h2, h3, h4, h5, h6, p, li, img') || target;

      if (lastElementRef.current && lastElementRef.current !== highlightTarget) {
        lastElementRef.current.classList.remove('samdu-screen-reader-target');
      }

      highlightTarget.classList.add('samdu-screen-reader-target');
      lastElementRef.current = highlightTarget;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        speakText(semanticText);
      }, 160);
    };

    // Sichqoncha oborilganda, klaviatura Tab bilan va smartfonda barmoq tekkanda
    document.addEventListener('mouseover', handleInspectElement, { passive: true });
    document.addEventListener('focusin', handleInspectElement, { passive: true });
    document.addEventListener('touchmove', handleTouchExplore, { passive: true });
    document.addEventListener('touchstart', handleTouchExplore, { passive: true });

    // Klaviaturadan tezkor boshqarish: Esc - to'xtatish, Alt+V - yoqish/o'chirish
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleStopSpeech();
      } else if (e.altKey && (e.key === 'v' || e.key === 'V' || e.key === 'м' || e.key === 'М')) {
        e.preventDefault();
        if (onToggle) onToggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mouseover', handleInspectElement);
      document.removeEventListener('focusin', handleInspectElement);
      document.removeEventListener('touchmove', handleTouchExplore);
      document.removeEventListener('touchstart', handleTouchExplore);
      window.removeEventListener('keydown', handleKeyDown);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (lastElementRef.current) {
        lastElementRef.current.classList.remove('samdu-screen-reader-target');
        lastElementRef.current = null;
      }
    };
  }, [isActive, extractSemanticText, speakText, handleStopSpeech, onToggle]);

  // Faol bo'lmaganda hech narsa ko'rsatilmaydi
  if (!isActive) return null;

  return (
    <aside
      className="samdu-screen-reader-hud spc-panel-preserve"
      role="region"
      aria-label={t('Ovozli jo‘rlik (Suxandon)')}
      aria-live="polite"
    >
      {/* 1. Header qismi */}
      <div className="samdu-hud-header">
        <div className="samdu-hud-title-wrap">
          <div className="samdu-hud-icon-badge" aria-hidden="true">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
          </div>
          <div>
            <h3 className="samdu-hud-title">{t('Suxandon faol')}</h3>
          </div>
          {/* Audio ekvalayzer to'lqinlari */}
          <div className="samdu-hud-waves" aria-hidden="true" title={isSpeaking ? 'Gapirmoqda...' : 'Kutmoqda'}>
            <span className={`samdu-wave-bar ${isSpeaking ? 'speaking' : ''}`} />
            <span className={`samdu-wave-bar ${isSpeaking ? 'speaking' : ''}`} />
            <span className={`samdu-wave-bar ${isSpeaking ? 'speaking' : ''}`} />
          </div>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className="samdu-hud-dismiss-btn"
          aria-label={t('Ovozli o‘qishni o‘chirish')}
          title={`${t('Ovozli o‘qishni o‘chirish')} (Alt+V)`}
        >
          <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* 2. Hozir o'qilayotgan matn ko'rinishi */}
      <div className="samdu-hud-text-preview" title={currentText || t('Mishkani matn ustiga olib borganingizda uni avtomatik o‘qib beradi')}>
        {currentText || (
          <span className="italic text-slate-400">
            {t('Mishkani matn ustiga olib borganingizda uni avtomatik o‘qib beradi')}
          </span>
        )}
      </div>

      {/* 3. Boshqaruv tugmalari: To'xtatish va Tezlik */}
      <div className="samdu-hud-controls">
        <button
          type="button"
          onClick={handleStopSpeech}
          className="samdu-hud-stop-btn"
          title={`${t('To‘xtatish')} (Esc)`}
        >
          <svg className="h-3 w-3 fill-current" viewBox="0 0 24 24">
            <rect x="4" y="4" width="16" height="16" rx="2" />
          </svg>
          <span>{t('To‘xtatish')}</span>
        </button>

        <div className="samdu-hud-btn-group" aria-label={t('Suxandon tezligi')}>
          <span className="text-[10px] text-slate-400 font-medium mr-1 hidden sm:inline">
            {t('Suxandon tezligi')}:
          </span>
          {[
            { val: 0.8, lbl: '0.8x' },
            { val: 1.0, lbl: '1.0x' },
            { val: 1.25, lbl: '1.25x' },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => onChangeRate && onChangeRate(preset.val)}
              className={`samdu-hud-rate-btn ${rate === preset.val ? 'active' : ''}`}
            >
              {preset.lbl}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
