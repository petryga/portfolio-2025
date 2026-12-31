import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Work from './Work';

const PROJECTS = [
  'GoVeyance',
  'ReadyWhen',
  'Expense Tracker',
  'Kanban board',
  'Support Portal',
  'Landing Page 2024',
  'Landing Page 2021',
  'Landing Page 2020',
];

// Listed in render order.
const SCRIPTS = [
  'GAIA Benchmark Agent',
  'Waste Sorting Classifier',
  'AutoCapitalize',
  'Home Assistant Voice Pipeline',
  'Grocery List Bot',
  'macOS Focus-Mode Script',
];

// Projects rendered without a public URL — these are the internal tools.
const PROJECTS_WITHOUT_LINK = ['Support Portal'];
// Projects rendered without a screenshot, which fall back to the lock tile.
const PROJECTS_WITHOUT_IMAGE = ['Support Portal'];

describe('Work', () => {
  it('renders inside a section addressable by the nav anchor', () => {
    const { container } = render(<Work />);
    expect(container.querySelector('section#work')).toBeInTheDocument();
  });

  it('renders both section headings', () => {
    render(<Work />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Selected Projects' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Scripts, Automation & Experiments',
      }),
    ).toBeInTheDocument();
  });

  it('renders every project title', () => {
    render(<Work />);
    for (const title of PROJECTS) {
      expect(screen.getByText(title), `${title} is missing`).toBeInTheDocument();
    }
  });

  it('renders exactly the expected number of projects', () => {
    const { container } = render(<Work />);
    // Each project is one grid anchor.
    const cards = container.querySelectorAll('.grid > .project');
    expect(cards.length).toBe(PROJECTS.length);
  });

  it('renders every script title', () => {
    render(<Work />);
    for (const title of SCRIPTS) {
      expect(screen.getByText(title), `${title} is missing`).toBeInTheDocument();
    }
  });

  it('renders exactly the expected number of scripts', () => {
    const { container } = render(<Work />);
    // Each script is one row in the list below the projects.
    const cards = container.querySelectorAll('.script');
    expect(cards.length).toBe(SCRIPTS.length);
  });

  it('renders the scripts in the intended order', () => {
    const { container } = render(<Work />);
    const titles = Array.from(container.querySelectorAll('.script h3')).map(
      (h) => h.textContent?.trim(),
    );
    expect(titles).toEqual(SCRIPTS);
  });

  it('gives each script a description and its tech', () => {
    const { container } = render(<Work />);
    container.querySelectorAll('.script').forEach((card) => {
      expect(card.querySelector('p')?.textContent?.trim().length ?? 0).toBeGreaterThan(20);
      expect(card.querySelector('p.font-mono')?.textContent?.trim()).toBeTruthy();
    });
  });

  it('gives each project a non-empty description', () => {
    const { container } = render(<Work />);
    const paragraphs = container.querySelectorAll('.grid > .project p');
    expect(paragraphs.length).toBe(PROJECTS.length);
    paragraphs.forEach((p) => {
      expect(p.textContent?.trim().length ?? 0).toBeGreaterThan(20);
    });
  });

  it('lists the tech of each project', () => {
    const { container } = render(<Work />);
    container.querySelectorAll('.grid > .project').forEach((card) => {
      expect(card.querySelector('div.font-mono')?.textContent).toMatch(/\w · \w/);
    });
  });

  it('opens and closes the long descriptions, and leaves short ones alone', () => {
    render(<Work />);
    fireEvent.click(screen.getByRole('button', { name: 'Read more about GoVeyance' }));
    const button = screen.getByRole('button', { name: 'Show less about GoVeyance' });
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(button.closest('a')).toBeNull();
    fireEvent.click(button);
    expect(
      screen.getByRole('button', { name: 'Read more about GoVeyance' }),
    ).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('button', { name: /Landing Page/ })).toBeNull();
  });

  it('gives touch screens a small link to the same site as the card', () => {
    const { container } = render(<Work />);
    container.querySelectorAll('.grid > .project').forEach((card) => {
      const cover = card.querySelector('a.absolute');
      const links = card.querySelectorAll('a.hidden');
      expect(links.length).toBe(cover ? 1 : 0);
      if (cover) expect(links[0]).toHaveAttribute('href', cover.getAttribute('href'));
    });
  });

  describe('external links', () => {
    it('opens every linked project in a new tab, safely', () => {
      render(<Work />);
      const links = screen
        .getAllByRole('link')
        .filter((a) => a.getAttribute('href'));

      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        expect(link).toHaveAttribute('target', '_blank');
        expect(link.getAttribute('rel')).toContain('noopener');
        expect(link.getAttribute('rel')).toContain('noreferrer');
      }
    });

    it('points the linked projects at absolute https URLs', () => {
      render(<Work />);
      screen
        .getAllByRole('link')
        .map((a) => a.getAttribute('href'))
        .filter((href): href is string => Boolean(href))
        .forEach((href) => {
          expect(href).toMatch(/^https:\/\//);
        });
    });

    it('links the projects whose titles name a live site', () => {
      const { container } = render(<Work />);
      const hrefByTitle = new Map<string, string | null>();
      container.querySelectorAll('.grid > .project').forEach((card) => {
        const title = card.querySelector('[class*="text-lg"]')?.textContent;
        // The project link is stretched over the card.
        const demo = card.querySelector('a.absolute');
        if (title) hrefByTitle.set(title.trim(), demo?.getAttribute('href') ?? null);
      });

      expect(hrefByTitle.get('GoVeyance')).toBe('https://goveyance.com/');
      expect(hrefByTitle.get('ReadyWhen')).toBe('https://readywhen.com/');
      expect(hrefByTitle.get('Landing Page 2020')).toBe(
        'https://petryga.github.io/portfolio-2020/',
      );
    });

    // A project with no `link` renders a non-anchor wrapper — an <a> without an
    // href is not a link (not focusable, not clickable) and must not carry
    // target="_blank".
    it('renders link-less projects as a non-anchor wrapper', () => {
      const { container } = render(<Work />);
      const cards = Array.from(container.querySelectorAll('.grid > .project'));
      const linkless = cards.filter((el) => !el.querySelector('a[href]'));

      expect(linkless.length).toBe(PROJECTS_WITHOUT_LINK.length);
      linkless.forEach((el) => {
        expect(el.className).toContain('cursor-default');
        expect(el).not.toHaveAttribute('href');
        expect(el).not.toHaveAttribute('target');
      });
      // Nothing can sit inside a link, so no card is one itself.
      expect(cards.filter((el) => el.tagName === 'A')).toEqual([]);
    });
  });

  describe('screenshots', () => {
    it('gives every screenshot descriptive alt text', () => {
      render(<Work />);
      const images = screen.getAllByRole('img');
      expect(images.length).toBe(
        PROJECTS.length - PROJECTS_WITHOUT_IMAGE.length,
      );
      for (const img of images) {
        expect(img).toHaveAccessibleName(/screenshot$/);
      }
    });

    it('names each screenshot after its project', () => {
      render(<Work />);
      expect(
        screen.getByAltText('GoVeyance screenshot'),
      ).toBeInTheDocument();
      expect(
        screen.getByAltText('Expense Tracker screenshot'),
      ).toBeInTheDocument();
    });

    it('falls back to a lock tile for projects with no public preview', () => {
      render(<Work />);
      const fallbacks = screen.getAllByText('Internal tool — no public preview');
      expect(fallbacks.length).toBe(PROJECTS_WITHOUT_IMAGE.length);
    });

    it('points every screenshot at a resolved asset, not a broken path', () => {
      render(<Work />);
      for (const img of screen.getAllByRole('img')) {
        const src = img.getAttribute('src');
        expect(src, 'image has no src').toBeTruthy();
        expect(src).not.toBe('undefined');
      }
    });

    // Links can't nest, so a card with a code link stretches its demo link
    // over the card and keeps the code link above it, both real links.
    it('gives each project with public code a demo link over the card and a code link', () => {
      render(<Work />);
      const demos = Object.fromEntries(
        screen
          .getAllByRole('link', { name: /live demo$/ })
          .map((a) => [a.getAttribute('aria-label'), a.getAttribute('href')]),
      );
      expect(demos['Expense Tracker live demo']).toBe('https://expense-tracker-fe-nu.vercel.app/');
      const code = screen
        .getAllByRole('link', { name: /Code on GitHub/ })
        .map((a) => a.getAttribute('href'));
      expect(code).toEqual([
        'https://github.com/petryga/expense-tracker-AI',
        'https://github.com/petryga/job-tracker',
        'https://github.com/petryga/portfolio-2024',
        'https://github.com/petryga/portfolio-2021',
        'https://github.com/petryga/portfolio-2020',
        'https://github.com/petryga/AutoCapitalize',
      ]);
    });
  });
});
