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
