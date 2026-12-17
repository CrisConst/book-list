import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Book } from '../../types';
import { BookLibrary } from './BookLibrary';

const initialBooks: readonly Book[] = [
  { id: '1', title: 'Emma', description: 'A matchmaker.' },
  { id: '2', title: 'Dracula', description: 'A count.' },
];

function setup() {
  const user = userEvent.setup();
  const getNewBook = vi.fn((addedCount: number) => ({
    title: `New book ${String(addedCount + 1)}`,
  }));
  render(<BookLibrary initialBooks={initialBooks} getNewBook={getNewBook} />);

  return { user, addButton: screen.getByRole('button', { name: 'Add new book' }) };
}

describe('BookLibrary', () => {
  it('shows the initial books and no status message', () => {
    setup();

    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('adds a book to the end of the list on each click', async () => {
    const { user, addButton } = setup();

    await user.click(addButton);
    await user.click(addButton);

    expect(screen.getAllByRole('heading').map((heading) => heading.textContent)).toEqual([
      'Emma',
      'Dracula',
      'New book 1',
      'New book 2',
    ]);
  });

  it('announces each added book and keeps focus on the button', async () => {
    const { user, addButton } = setup();

    await user.click(addButton);
    expect(screen.getByRole('status')).toHaveTextContent(
      'Added New book 1. The list now has 3 books.',
    );

    await user.click(addButton);
    expect(screen.getByRole('status')).toHaveTextContent(
      'Added New book 2. The list now has 4 books.',
    );
    expect(addButton).toHaveFocus();
  });

  it('keeps a description hidden when another book is added', async () => {
    const { user, addButton } = setup();
    await user.click(screen.getByRole('button', { name: 'Description of Emma' }));

    await user.click(addButton);

    expect(screen.getByText('A matchmaker.')).not.toBeVisible();
    expect(screen.getByText('A count.')).toBeVisible();
  });
});
