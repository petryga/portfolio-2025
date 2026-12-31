import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import OffTheClock from './OffTheClock';
import { offTheClock } from '@/data/offTheClock';

describe('OffTheClock', () => {
  it('renders a labelled picture for every entry', () => {
    render(<OffTheClock />);
    const items = screen.getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(
      offTheClock.map((picture) => picture.label),
    );
    for (const item of items) {
      expect(item.querySelectorAll('svg path').length).toBeGreaterThan(0);
    }
  });

  // A short row or a missing color would leave a hole in the drawing.
  it('draws every frame on one grid, using only colors that exist', () => {
    for (const { label, colors, frames } of offTheClock) {
      const width = frames[0][0].length;
      // index.css only has loops of two and three frames.
      expect([2, 3, 4], label).toContain(frames.length);
      for (const frame of frames) {
        expect(frame.length, label).toBe(frames[0].length);
      }
      for (const row of frames.flat()) {
        expect(row.length, label).toBe(width);
        for (const pixel of row.replaceAll('.', '')) {
          expect(colors, `${label} has no color "${pixel}"`).toHaveProperty(pixel);
        }
      }
    }
  });
});
