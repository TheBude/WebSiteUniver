import React, { useState } from 'react';
import { translate } from '../../i18n';
import { homeNews } from '../../data/samduHomeNews';
import './NewsSection.css';

// SamDU rasmiy saytidan olingan haqiqiy yangiliklar va e'lonlar ma'lumotlari
const newsAndAnnouncements = homeNews;

export default function NewsSection({ language = 'uz', onNewsClick }) {
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'news', 'announcement'
  const t = (key) => translate(key, language);

  const filteredItems = newsAndAnnouncements.filter((item) => {
    if (activeTab === 'all') return true;
    return item.type === activeTab;
  });

  const featured = filteredItems.find((n) => n.isFeatured) || filteredItems[0];
  const sideItems = filteredItems.filter((n) => n.id !== featured?.id).slice(0, 3);

  const handleItemClick = (newsItem) => {
    if (onNewsClick) {
      onNewsClick(newsItem);
    } else {
      window.location.hash = newsItem.id === 'all' ? 'Yangiliklar' : `Yangiliklar/${newsItem.id}`;
    }
  };

  return (
    <section className="samdu-news-section" aria-label={t('So‘nggi yangiliklar va e’lonlar')}>
      {/* Sarlavha va Filtrlash Paneli */}
      <div className="samdu-news-header">
        <div className="samdu-news-title-wrap">
          <span className="samdu-news-badge" />
          <h2 className="samdu-news-main-title">{t('So‘nggi yangiliklar va e’lonlar')}</h2>
        </div>

        {/* Tab filtrlari */}
        <div className="samdu-news-tabs">
          <button
            type="button"
            className={`samdu-tab-btn ${activeTab === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            {t('Barchasi')}
          </button>
          <button
            type="button"
            className={`samdu-tab-btn ${activeTab === 'news' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            {t('Yangiliklar')}
          </button>
          <button
            type="button"
            className={`samdu-tab-btn ${activeTab === 'announcement' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('announcement')}
          >
            {t("E'lonlar")}
          </button>
        </div>

        <button
          type="button"
          className="samdu-news-all-btn"
          onClick={() => handleItemClick({ id: 'all' })}
        >
          <span>{t('Barcha yangiliklar')}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Yangiliklar to'ri */}
      {featured ? (
        <div className="samdu-news-layout">
          {/* Katta bosh yangilik */}
          <div
            className="samdu-featured-card"
            onClick={() => handleItemClick(featured)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleItemClick(featured);
                }
              }}
          >
            <div className="samdu-card-media">
              <img
                src={featured.image}
                alt={featured.title[language] || featured.title.uz}
                loading="lazy"
                decoding="async"
              />
              <span className="samdu-category-tag">
                {featured.category[language] || featured.category.uz}
              </span>
            </div>
            <div className="samdu-featured-body">
              <div className="samdu-news-meta">
                <span className="samdu-meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {featured.date}
                </span>
                <span className="samdu-meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  {featured.views}
                </span>
              </div>
              <h3 className="samdu-featured-title">
                {featured.title[language] || featured.title.uz}
              </h3>
              {featured.excerpt && (
                <p className="samdu-featured-desc">
                  {featured.excerpt[language] || featured.excerpt.uz}
                </p>
              )}
              <div className="samdu-read-link">
                <span>{t('Batafsil o‘qish')}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </div>
            </div>
          </div>

          {/* Yon tomondagi yangiliklar ro'yxati */}
          <div className="samdu-side-news-list">
            {sideItems.map((item) => (
              <div
                key={item.id}
                className="samdu-side-card"
                onClick={() => handleItemClick(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleItemClick(item);
                }
              }}
              >
                <div className="samdu-side-media">
                  <img
                    src={item.image}
                    alt={item.title[language] || item.title.uz}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="samdu-side-info">
                  <div className="samdu-news-meta">
                    <span className="samdu-meta-item">{item.date}</span>
                    <span className="samdu-meta-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      {item.views}
                    </span>
                  </div>
                  <h4 className="samdu-side-title">
                    {item.title[language] || item.title.uz}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}