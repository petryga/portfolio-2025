import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Experience from './Experience';
import { timeline } from '@/data/experience';

describe('Experience', () => {
  it('renders every timeline entry in order', () => {
    render(<Experience />);
    const titles = screen
      .getAllByRole('heading', { level: 3 })
      .map((h) => h.textContent);
    expect(titles).toEqual(timeline.map((entry) => entry.title));
  });

  it('renders every highlight', () => {
    render(<Experience />);
    for (const highlight of timeline.flatMap((entry) => entry.highlights ?? [])) {
      expect(screen.getByText(highlight)).toBeInTheDocument();
    }
  });

  // A side branch needs a main entry on both sides to fork from and merge into.
  it('starts and ends on main', () => {
    expect(timeline[0].branch).toBe('main');
    expect(timeline[timeline.length - 1].branch).toBe('main');
  });

  it('removes its scroll listener on unmount', () => {
    const { unmount } = render(<Experience />);
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    unmount();
    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
  });
});
