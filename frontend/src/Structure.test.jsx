import { cleanup, render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it } from 'vitest';
import App from './App';
import { structureKeys } from './data/samduStructureKeys';
import { structurePages } from './data/samduStructureData';
import { sidebarNavigation } from './data/sidebarData';
import { getSamduPageContent } from './data/samduPagesData';
import { getSiteSearchResults } from './utils/siteSearchIndex';

window.scrollTo = () => {};

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.location.hash = '';
});

const sidebarLabels = new Set();
(function collect(items) {
  for (const item of items) {
    sidebarLabels.add(item.label);
    if (item.children) collect(item.children);
  }
})(sidebarNavigation);

describe('Faculty, institute and department data', () => {
  it('has data for every key and no stray entries', () => {
    expect(Object.keys(structurePages).sort()).toEqual([...structureKeys].sort());
    expect(structureKeys.length).toBeGreaterThanOrEqual(90);
  });

  it('contains no personal contact details or biographies', () => {
    const json = JSON.stringify(structurePages);
    expect(json).not.toMatch(/[\w.-]+@[\w.-]+\.\w+/);
    expect(json).not.toMatch(/\+\s?998|\+99866|\b998\s?\d{2}\s?\d{3}/);
    expect(json).not.toMatch(/(Biografiya|Биография|Biography)/);
  });

  it('every faculty, institute and department list is reachable from the sidebar', () => {
    for (const [key, entry] of Object.entries(structurePages)) {
      if (entry.kind === 'faculty' || entry.kind === 'institute' || entry.kind === 'list') {
        expect(sidebarLabels.has(key), key).toBe(true);
      }
    }
  });

  it('every department link points to an existing page', () => {
    for (const entry of Object.values(structurePages)) {
      for (const dept of entry.departments || []) {
        if (dept.hasPage) {
          expect(structurePages[dept.key]?.kind, dept.key).toBe('department');
        }
      }
      if (entry.kind === 'department') expect(structurePages[entry.parentKey]?.kind).toBe('list');
    }
  });

  it('every page credits the official source', () => {
    for (const [key, entry] of Object.entries(structurePages)) {
      expect(entry.source?.uz, key).toMatch(/^https:\/\/www\.samdu\.uz\/uz\/pages\//);
    }
  });

  it('recognises department names as known pages and finds them in search', () => {
    expect(getSamduPageContent('Matematik tahlil kafedrasi')).not.toBeNull();
    const results = getSiteSearchResults('matematik tahlil');
    expect(results.some((r) => r.targetHash === 'Matematik tahlil kafedrasi')).toBe(true);
  });
});

describe('Faculty and department pages', () => {
  it('shows the dean, sections and linked departments of a faculty', async () => {
    window.location.hash = '#Matematika fakulteti';
    render(<App />);

    expect(await screen.findByText('Xalxo‘jayev Ahmad Miyassarovich')).toBeInTheDocument();
    expect(screen.getByText('Fakultet dekani')).toBeInTheDocument();
    expect(screen.getByText('Fakultet haqida')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Matematik tahlil kafedrasi' })).toHaveAttribute('href', '#Matematik tahlil kafedrasi');
    expect(screen.getByRole('link', { name: /Rasmiy saytda ochish/ })).toHaveAttribute('href', 'https://www.samdu.uz/uz/pages/mathematics_faculty');
  });

  it('opens a department page from the faculty page', async () => {
    window.location.hash = '#Matematika fakulteti';
    render(<App />);

    fireEvent.click(await screen.findByRole('link', { name: 'Matematik tahlil kafedrasi' }));
    window.location.hash = '#Matematik tahlil kafedrasi';

    expect(await screen.findByText('Xasanov Gafurjan Aknazarovich')).toBeInTheDocument();
    expect(screen.getByText('Kafedra mudiri')).toBeInTheDocument();
    expect(screen.getByText('Kafedra a’zolari')).toBeInTheDocument();
    await waitFor(() => expect(document.title).toBe('Matematik tahlil kafedrasi — Samarqand davlat universiteti'));
  });

  it('renders content in the selected language', async () => {
    window.localStorage.setItem('samdu-language', 'ru');
    window.location.hash = '#Matematika fakulteti';
    render(<App />);

    expect(await screen.findByText('Декан факультета')).toBeInTheDocument();
    expect(screen.getByText('Математический факультет', { selector: 'h1' })).toBeInTheDocument();
  });

  it('does not show a department that has no page as a link', async () => {
    window.location.hash = '#Agrobiotexnologiyalar va oziq-ovqat xavfsizligi instituti kafedralari';
    render(<App />);

    const missing = await screen.findByText('Meva sabzavotchilik va uzumchilik kafedrasi');
    expect(missing.closest('a')).toBeNull();
    const list = within(missing.closest('ul'));
    expect(list.getAllByRole('link').length).toBe(3);
  });

  it('says so honestly when the official page has no content', async () => {
    window.location.hash = '#Telekommunikatsiya va kompyuter injiniring fakulteti';
    render(<App />);

    expect(await screen.findByText(/rasmiy saytda joylashtirilgan/)).toBeInTheDocument();
    expect(screen.queryByText(/Faol \/ Rasmiy/)).not.toBeInTheDocument();
  });
});
