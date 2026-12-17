import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
import { mockBooks } from './features/books/data/mockBooks';
import { getAccessibilityViolations } from './test/getAccessibilityViolations';

describe('App', () => {
  it('shows the page heading and all mock books', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1, name: 'Book list' })).toBeVisible();
    expect(screen.getAllByRole('listitem')).toHaveLength(mockBooks.length);
  });

  it('keeps adding books after the mock books run out', async () => {
    const user = userEvent.setup();
    render(<App />);
    const addButton = screen.getByRole('button', { name: 'Add new book' });

    for (let click = 0; click < 4; click += 1) {
      await user.click(addButton);
    }

    expect(screen.getAllByRole('listitem')).toHaveLength(mockBooks.length + 4);
    expect(screen.getAllByRole('heading', { name: 'Dracula' })).toHaveLength(2);
  });

  it('has no detectable accessibility violations in any state', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    expect(await getAccessibilityViolations(container)).toEqual([]);

    fireEvent.error(screen.getByRole('img', { name: 'Cover of Moby-Dick' }));
    await user.click(screen.getByRole('button', { name: 'Description of Moby-Dick' }));
    await user.click(screen.getByRole('button', { name: 'Add new book' }));

    expect(await getAccessibilityViolations(container)).toEqual([]);
  });
});
