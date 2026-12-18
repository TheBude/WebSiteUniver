import { cleanup, render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';
import { getSamduPageContent } from './data/samduPagesData';

window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.location.hash = '';
  document.documentElement.classList.remove('dark-mode', 'dark', 'vision-mode');
});

describe('Hash routing', () => {
  it('does not crash on a malformed URI hash', async () => {
    window.location.hash = '#%E0%A4%A';
    render(<App />);

    expect(await screen.findByTestId('page-not-found')).toBeInTheDocument();
  });

  it('shows a not-found page for unknown hashes instead of inventing an official page', async () => {
    window.location.hash = '#Prezident Qarori: Universitet yopildi';
    render(<App />);

    expect(await screen.findByTestId('page-not-found')).toBeInTheDocument();
    expect(screen.queryByText(/Universitet yopildi/)).not.toBeInTheDocument();
    expect(screen.queryByText('Faol / Rasmiy')).not.toBeInTheDocument();
  });

  it('still renders pages that exist in the menu', async () => {
    window.location.hash = '#Fakultetlar';
    render(<App />);

    expect(await screen.findByRole('article', { name: /Fakultetlar/ })).toBeInTheDocument();
    expect(screen.queryByTestId('page-not-found')).not.toBeInTheDocument();
  });

  it('resolves every menu label to a page and rejects unknown labels', () => {
    expect(getSamduPageContent('Fakultetlar')).not.toBeNull();
    expect(getSamduPageContent('Matematika fakulteti')).not.toBeNull();
    expect(getSamduPageContent('NoSuchPage123')).toBeNull();
    expect(getSamduPageContent('%E0%A4%A')).toBeNull();
  });
});

describe('Keyboard accessibility', () => {
  it('offers a skip link to the main content', () => {
    render(<App />);

    const link = screen.getByRole('link', { name: 'Asosiy mazmunga o‘tish' });
    fireEvent.click(link);
    expect(document.getElementById('main-content')).toHaveFocus();
    expect(window.location.hash).toBe('');
  });

  it('closes the chat dialog with Escape', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: 'SamDU AI Maslahatchi' })[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes the expanded sidebar with Escape', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: 'Bo‘limlar panelini kengaytirish' })[0]);
    expect(screen.getAllByRole('button', { name: 'Menyuni yopish' }).length).toBeGreaterThan(0);

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.getAllByRole('button', { name: 'Bo‘limlar panelini kengaytirish' }).length).toBeGreaterThan(0);
  });

  it('activates quick service cards with Space as well as Enter', async () => {
    render(<App />);

    const card = document.querySelector('.samdu-service-card[role="button"]');
    fireEvent.keyDown(card, { key: ' ' });

    await waitFor(() => expect(window.location.hash).not.toBe(''));
  });
});

describe('Home section anchors', () => {
  it('keeps the home page for the tech-capabilities search anchor', () => {
    window.location.hash = '#tech-capabilities-section';
    render(<App />);

    expect(screen.queryByTestId('page-not-found')).not.toBeInTheDocument();
    expect(document.getElementById('tech-capabilities-section')).toBeInTheDocument();
  });

  it('links chatbot doctoral answers to an existing page', () => {
    expect(getSamduPageContent('Doktorantura')).not.toBeNull();
  });
});

describe('News deep links', () => {
  it('opens a home page news card as its own article address', async () => {
    render(<App />);

    const card = document.querySelector('.samdu-featured-card');
    fireEvent.keyDown(card, { key: ' ' });

    await waitFor(() => expect(window.location.hash).toMatch(/^#Yangiliklar\/h\d+$/));
  });

  it('renders the article modal for #Yangiliklar/<id>', async () => {
    window.location.hash = '#Yangiliklar/h2';
    render(<App />);

    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    expect(screen.queryByTestId('page-not-found')).not.toBeInTheDocument();
  });
});

describe('Chatbot intent matching', () => {
  it('answers student-count questions with university statistics', async () => {
    const { getChatBotAnswer } = await import('./utils/samduChatEngine');
    expect(getChatBotAnswer('nechta talaba o‘qiydi').text).toMatch(/34 635/);
    expect(getChatBotAnswer('how many students are there?', 'en').text).toMatch(/34,635/);
  });

  it('does not invent a tuition amount and points to admissions', async () => {
    const { getChatBotAnswer } = await import('./utils/samduChatEngine');
    const answer = getChatBotAnswer('kontrakt narxi qancha');
    expect(answer.text).toMatch(/To‘lov-kontrakt miqdori/);
    expect(answer.link.hash).toBe('Qabul 2026');
  });

  it('falls back instead of matching only the first word of a longer keyword', async () => {
    const { getChatBotAnswer } = await import('./utils/samduChatEngine');
    expect(getChatBotAnswer('Universitet yopildimi?').text).toMatch(/Kechirasiz/);
  });
});

describe('Placeholder pages, titles and stored settings', () => {
  it('menu pages without real content say so and link to the official site', async () => {
    window.location.hash = '#Matematika fakulteti';
    render(<App />);

    expect(await screen.findByRole('link', { name: /Rasmiy saytda ochish/ })).toHaveAttribute('href', 'https://www.samdu.uz');
    expect(screen.queryByText(/Faol \/ Rasmiy/)).not.toBeInTheDocument();
    expect(screen.queryByText(/strategiyasiga muvofiq/)).not.toBeInTheDocument();
  });

  it('puts the page name into the browser title on inner pages', async () => {
    window.location.hash = '#Matematika fakulteti';
    render(<App />);

    await screen.findByRole('article');
    await waitFor(() => expect(document.title).toBe('Matematika fakulteti — Samarqand davlat universiteti'));
  });

  it('ignores out-of-range vision settings from localStorage', () => {
    window.localStorage.setItem('samdu-vision-mode', 'true');
    window.localStorage.setItem('samdu-vision-zoom-scale', '99999');
    window.localStorage.setItem('samdu-vision-font-scale', '900');
    render(<App />);

    expect(document.documentElement.style.getPropertyValue('--vision-zoom-scale')).toBe('1');
    expect(document.documentElement.style.getPropertyValue('--vision-font-scale')).toBe('1');
  });

  it('uses the official social media links', () => {
    render(<App />);

    const hrefs = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('https://t.me/SamDUeduuz');
    expect(hrefs).toContain('https://www.instagram.com/SamDUeduuz/');
    expect(hrefs).toContain('https://www.facebook.com/SamDUeduuzz/');
    expect(hrefs).toContain('https://www.youtube.com/c/Samarqanddavlatuniversiteti');
  });
});
