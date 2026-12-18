import React, { useState, useEffect, useRef } from 'react';
import { translate } from '../../i18n';
import { getChatBotAnswer, quickPromptChips } from '../../utils/samduChatEngine';
import './SamduChatBot.css';

/**
 * SamDU AI Maslahatchi — Mukammallashtirilgan Sun'iy Intellekt Chatbot (v2.0).
 * Imkoniyatlar:
 * 1. 16 ta chuqur bilimlar to'plami (Qabul, Fakultetlar, Stipendiyalar, Manzil, HEMIS va h.k.)
 * 2. Markdown va ro'yxatlarni chiroyli formatlash
 * 3. Matnni ovozli o'qish (Text-to-Speech / Tinglash)
 * 4. Ovozli savol berish (Speech-to-Text / Mikrofon)
 * 5. Javoblardan nusxa olish (Copy to clipboard)
 * 6. Interaktiv deep-linklar va kontekstli taklif chiplari
 */
export default function SamduChatBot({ language = 'uz', onNavigate }) {
  const t = (key) => translate(key, language);

  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [copiedMsgId, setCopiedMsgId] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const triggerRef = useRef(null);
  const recognitionRef = useRef(null);

  // Dastlabki salomlashuv xabari
  const initialBotMessage = {
    id: 'welcome',
    sender: 'bot',
    text: getChatBotAnswer('', language).text,
    suggestions: quickPromptChips[language] || quickPromptChips.uz,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };

  const [messages, setMessages] = useState([initialBotMessage]);

  // Til o'zgarganda dastlabki xabarni yangilash (agar foydalanuvchi hali yozmagan bo'lsa)
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length <= 1) {
        return [{
          id: 'welcome',
          sender: 'bot',
          text: getChatBotAnswer('', language).text,
          suggestions: quickPromptChips[language] || quickPromptChips.uz,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }];
      }
      return prev;
    });
  }, [language]);

  // Xabarlar ro'yxati pastiga avtomatik tushish
  useEffect(() => {
    if (isOpen && typeof messagesEndRef.current?.scrollIntoView === 'function') {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  // Chat ochilganda inputga fokus qilish
  useEffect(() => {
    if (isOpen) {
      setShowGreeting(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    } else {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setSpeakingMsgId(null);
    }
  }, [isOpen]);

  // Taklif pufagi bir necha soniyadan so'ng o'zi yo'qoladi (kontent ustini yopib turmasligi uchun)
  useEffect(() => {
    const timer = window.setTimeout(() => setShowGreeting(false), 12000);
    return () => window.clearTimeout(timer);
  }, []);

  // Esc tugmasi chat oynasini yopadi va fokusni trigger tugmasiga qaytaradi
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // AI bot javobini qidirish va tabiiy yozish effekti (400ms kechikish)
    setTimeout(() => {
      const answer = getChatBotAnswer(query, language);
      const botMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: answer.text,
        link: answer.link,
        suggestions: answer.suggestions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 420);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const handleDeepLink = (hash) => {
    if (onNavigate) {
      onNavigate(hash);
    } else {
      window.location.hash = hash;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    // Mobil qurilmada chatni avtomatik kichraytirish
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setIsOpen(false);
    }
  };

  const handleResetChat = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMsgId(null);
    setMessages([{
      id: 'welcome-' + Date.now(),
      sender: 'bot',
      text: getChatBotAnswer('', language).text,
      suggestions: quickPromptChips[language] || quickPromptChips.uz,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
  };

  // Ovozli tinglash (Text-to-Speech)
  const handleToggleSpeak = (msgId, text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    if (speakingMsgId === msgId) {
      window.speechSynthesis.cancel();
      setSpeakingMsgId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#•]/g, '').trim();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
    utterance.rate = 1.0;

    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);

    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Matndan nusxa olish (Copy to clipboard)
  const handleCopyMessage = (msgId, text) => {
    const cleanText = text.replace(/\*\*/g, '');
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(cleanText).then(() => {
        setCopiedMsgId(msgId);
        setTimeout(() => setCopiedMsgId(null), 2000);
      }).catch(() => {});
    }
  };

  // Ovozli savol berish (Speech-to-Text)
  const handleToggleVoiceInput = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(t('Brauzeringiz ovozli kiritishni qo‘llab-quvvatlamaydi'));
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0]?.[0]?.transcript;
        if (transcript) {
          setInput(transcript);
          handleSendMessage(transcript);
        }
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  // Xabar matnini formatlash
  const renderMessageContent = (text, isBot) => {
    if (!text) return null;
    if (!isBot) return <p className="samdu-chat-text-plain">{text}</p>;

    const lines = text.split('\n');

    return (
      <div className="samdu-chat-formatted-body">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="samdu-chat-spacer" />;
          }

          // **matn** ni ajratib olish
          const parts = line.split(/(\*\*.*?\*\*)/g);
          const renderedLine = parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="samdu-chat-strong">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          });

          const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');

          return (
            <p key={idx} className={`samdu-chat-para ${isBullet ? 'is-bullet' : ''}`}>
              {renderedLine}
            </p>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {/* 1. Suzuvchi trigger tugmasi va popup */}
      <div className="samdu-chat-trigger-wrap" role="region" aria-label={t('SamDU AI Maslahatchi')}>
        {showGreeting && !isOpen && (
          <div className="samdu-chat-greeting-bubble">
            <button
              type="button"
              className="samdu-chat-greeting-open"
              onClick={() => setIsOpen(true)}
            >
              <span aria-hidden="true">💬</span> {t('Savolingiz bormi? Yordam beraman!')}
            </button>
            <button
              type="button"
              className="samdu-chat-greeting-close"
              onClick={(e) => {
                e.stopPropagation();
                setShowGreeting(false);
              }}
              aria-label={t('Menyuni yopish')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        )}

        <button
          type="button"
          ref={triggerRef}
          className="samdu-chat-trigger-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          title={isOpen ? t('Chatni yopish') : t('SamDU AI Maslahatchi')}
          aria-label={isOpen ? t('Chatni yopish') : t('SamDU AI Maslahatchi')}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        >
          {!isOpen && <span className="samdu-chat-badge-pulse" aria-hidden="true" />}
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="22" height="22">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="26" height="26">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          )}
        </button>
      </div>

      {/* 2. Asosiy Chat Oynasi */}
      {isOpen && (
        <aside
          className="samdu-chat-window"
          role="dialog"
          aria-modal="true"
          aria-labelledby="samdu-chat-title"
        >
          {/* Header */}
          <div className="samdu-chat-header">
            <div className="samdu-chat-header-info">
              <div className="samdu-chat-avatar">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <circle cx="12" cy="5" r="2" />
                  <path d="M12 7v4M8 16h.01M16 16h.01" />
                </svg>
                <span className="samdu-chat-avatar-status" />
              </div>
              <div className="samdu-chat-title-box">
                <h3 id="samdu-chat-title">{t('SamDU AI Maslahatchi')}</h3>
                <div className="samdu-chat-status-pill">
                  <span className="samdu-chat-status-dot" />
                  <span>{t('Onlayn yordamchi')} (NLP v2.0)</span>
                </div>
              </div>
            </div>

            <div className="samdu-chat-header-actions">
              <button
                type="button"
                className="samdu-chat-tool-btn"
                onClick={handleResetChat}
                title={t('Yangi suhbat')}
                aria-label={t('Yangi suhbat')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                  <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
                  <path d="M3 21v-5h5" />
                </svg>
              </button>

              <button
                type="button"
                className="samdu-chat-tool-btn"
                onClick={() => setIsOpen(false)}
                title={t('Chatni yopish')}
                aria-label={t('Chatni yopish')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="14" height="14">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Habarlar maydoni */}
          <div className="samdu-chat-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`samdu-chat-msg ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
              >
                <div className="samdu-chat-bubble">
                  {renderMessageContent(msg.text, msg.sender === 'bot')}

                  {/* Bot javoblariga qo'shimcha tezkor asboblar (Ovozli o'qish, Nusxa olish) */}
                  {msg.sender === 'bot' && (
                    <div className="samdu-chat-msg-actions">
                      <button
                        type="button"
                        className={`samdu-chat-action-btn ${speakingMsgId === msg.id ? 'is-active' : ''}`}
                        onClick={() => handleToggleSpeak(msg.id, msg.text)}
                        title={speakingMsgId === msg.id ? "To'xtatish" : "Ovozli tinglash"}
                        aria-label="Ovozli tinglash"
                      >
                        {speakingMsgId === msg.id ? (
                          <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
                            <rect x="6" y="4" width="4" height="16" />
                            <rect x="14" y="4" width="4" height="16" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                          </svg>
                        )}
                        <span>{speakingMsgId === msg.id ? "To'xtatish" : "Tinglash"}</span>
                      </button>

                      <button
                        type="button"
                        className="samdu-chat-action-btn"
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        title="Nusxa olish"
                        aria-label="Nusxa olish"
                      >
                        {copiedMsgId === msg.id ? (
                          <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="13" height="13" className="text-emerald-500">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                            <span className="text-emerald-500 font-bold">Nusxalandi</span>
                          </>
                        ) : (
                          <>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                              <rect x="9" y="9" width="13" height="13" rx="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            <span>Nusxa olish</span>
                          </>
                        )}
                      </button>

                      <span className="samdu-chat-timestamp">{msg.timestamp}</span>
                    </div>
                  )}
                </div>

                {/* Deep link tugmasi */}
                {msg.link && (
                  <button
                    type="button"
                    className="samdu-chat-deeplink-btn"
                    onClick={() => handleDeepLink(msg.link.hash)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="13" height="13">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    <span>{msg.link.label || t('Sahifani ochish')}</span>
                  </button>
                )}

                {/* Tavsiya etilgan keyingi savollar chiplari */}
                {msg.suggestions && msg.suggestions.length > 0 && msg.suggestions !== (quickPromptChips[language] || quickPromptChips.uz) && (
                  <div className="samdu-chat-suggestions-wrap">
                    {msg.suggestions.map((suggestion, sIdx) => (
                      <button
                        key={sIdx}
                        type="button"
                        className="samdu-chat-suggestion-chip"
                        onClick={() => handleSendMessage(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Yozish animatsiyasi indikatori */}
            {isTyping && (
              <div className="samdu-chat-msg is-bot">
                <div className="samdu-chat-typing-bubble" aria-label="AI javob yozmoqda...">
                  <span className="samdu-chat-typing-dot" />
                  <span className="samdu-chat-typing-dot" />
                  <span className="samdu-chat-typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Tezkor mavzular paneli (Quick Chips) */}
          <div className="samdu-chat-quick-chips">
            {(quickPromptChips[language] || quickPromptChips.uz).map((chip, idx) => (
              <button
                key={idx}
                type="button"
                className="samdu-chat-suggestion-chip"
                onClick={() => handleSendMessage(chip)}
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Kiritish formasi */}
          <form className="samdu-chat-input-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="samdu-chat-input"
              placeholder={t('Savolingizni yozing...')}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => {
                setTimeout(() => {
                  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
                }, 300);
              }}
              disabled={isTyping}
            />

            {/* Ovozli qidiruv tugmasi (Mikrofon) */}
            <button
              type="button"
              className={`samdu-chat-mic-btn ${isListening ? 'is-listening' : ''}`}
              onClick={handleToggleVoiceInput}
              title={isListening ? "Tinglanmoqda..." : "Ovoz orqali so'rash"}
              aria-label="Ovoz orqali so'rash"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="16" height="16">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </button>

            <button
              type="submit"
              className="samdu-chat-send-btn"
              disabled={!input.trim() || isTyping}
              title={t('Yuborish')}
              aria-label={t('Yuborish')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="16" height="16">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
