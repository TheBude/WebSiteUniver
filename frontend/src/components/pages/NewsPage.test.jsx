import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import NewsPage from './NewsPage';
import { samduNewsList } from '../../data/samduNewsData';
import { homeNews } from '../../data/samduHomeNews';

afterEach(() => {
  cleanup();
  window.location.hash = '';
});

describe('NewsPage Component', () => {
  it('renders news articles from samdu.uz', () => {
    render(<NewsPage language="uz" onBack={() => {}} />);

    // Check main title
    expect(screen.getByText('Samarqand davlat universiteti yangiliklari')).toBeInTheDocument();

    // Check presence of scraped news titles
    expect(screen.getByText(/Mehnat muhofazasi masalalari muhokama qilindi/i)).toBeInTheDocument();
    expect(screen.getByText(/Millat va mas’uliyat/i)).toBeInTheDocument();
  });

  it('filters news based on search input', () => {
    render(<NewsPage language="uz" onBack={() => {}} />);

    const searchInput = screen.getAllByPlaceholderText(/Yangiliklar bo‘yicha qidirish/i)[0];
    fireEvent.change(searchInput, { target: { value: 'Lazer' } });

    expect(screen.getAllByText(/lazer/i).length).toBeGreaterThan(0);
  });

  it('gives every article its own address when opened', () => {
    render(<NewsPage language="uz" onBack={() => {}} />);

    const articleCard = screen.getAllByText(/Millat va mas’uliyat/i)[0];
    fireEvent.click(articleCard);

    expect(window.location.hash).toBe(`#Yangiliklar/${samduNewsList.find((n) => /Millat va mas’uliyat/.test(n.title.uz)).id}`);
  });

  it('shows the article modal for an article id and closes it back to the list', () => {
    const article = samduNewsList[0];
    render(<NewsPage language="uz" onBack={() => {}} articleId={article.id} />);

    expect(screen.getByRole('dialog', { name: article.title.uz })).toBeInTheDocument();
    expect(screen.getByText(/Rasmiy saytda ochish/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /yopish/i })[0]);
    expect(window.location.hash).toBe('#Yangiliklar');
  });

  it('closes the article modal with Escape', () => {
    render(<NewsPage language="uz" onBack={() => {}} articleId={samduNewsList[0].id} />);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(window.location.hash).toBe('#Yangiliklar');
  });

  it('opens home page news cards that have no body text', () => {
    const card = homeNews.find((n) => !n.excerpt);
    render(<NewsPage language="uz" onBack={() => {}} articleId={card.id} />);

    expect(screen.getByRole('dialog', { name: card.title.uz })).toBeInTheDocument();
  });

  it('ignores an unknown article id and shows the list', () => {
    render(<NewsPage language="uz" onBack={() => {}} articleId="does-not-exist" />);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Samarqand davlat universiteti yangiliklari')).toBeInTheDocument();
  });
});
