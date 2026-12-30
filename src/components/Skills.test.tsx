import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Skills from './Skills';
import { skillCategories } from '@/data/skills';

describe('Skills', () => {
  it('renders the Skills heading', () => {
    render(<Skills />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Skills' }),
    ).toBeInTheDocument();
  });

  // Driven off the real data module, so adding a skill to skills.ts cannot
  // silently fail to render.
  it('renders each category with all of its skills', () => {
    const { container } = render(<Skills />);
    const rows = Array.from(container.querySelectorAll('.skill-row'));
    expect(rows.length).toBe(skillCategories.length);
    skillCategories.forEach(({ category, skills }, i) => {
      expect(rows[i].querySelector('h3')).toHaveTextContent(category);
      expect(rows[i].querySelector('p')?.textContent).toBe(skills.join(' · '));
    });
  });
});
