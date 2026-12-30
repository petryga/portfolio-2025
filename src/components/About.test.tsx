import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import About from './About';

describe('About', () => {
  it('renders inside a section addressable by the nav anchor', () => {
    const { container } = render(<About />);
    expect(container.querySelector('section#about')).toBeInTheDocument();
  });

  it('renders the About heading', () => {
    render(<About />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'About' }),
    ).toBeInTheDocument();
  });

  it('renders the bio copy', () => {
    render(<About />);
    expect(
      screen.getByText(/early-stage legal tech startup/),
    ).toBeInTheDocument();
    expect(screen.getByText(/I run a home server/)).toBeInTheDocument();
  });
});
