import { afterEach, describe, expect, it, vi } from 'vitest';
import { enableTransitionsOnceStyled } from './enableTransitionsOnceStyled';

const root = document.documentElement;

describe('enableTransitionsOnceStyled', () => {
  afterEach(() => {
    root.classList.remove('styled');
    root.style.removeProperty('--background');
  });

  it('waits until the stylesheet has applied', async () => {
    enableTransitionsOnceStyled();
    await new Promise((resolve) => setTimeout(resolve, 60));
    expect(root).not.toHaveClass('styled');

    root.style.setProperty('--background', '0 0% 99%');
    await vi.waitFor(() => expect(root).toHaveClass('styled'));
  });
});
