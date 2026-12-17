import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookList } from './BookList';

describe('BookList', () => {
  it('shows one list item per book, in order', () => {
    render(
      <BookList
        books={[
          { id: '1', title: 'Emma', description: 'A matchmaker.' },
          { id: '2', title: 'Dracula' },
        ]}
      />,
    );

    const list = screen.getByRole('list', { name: 'Books' });
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(
      within(list)
        .getAllByRole('heading')
        .map((heading) => heading.textContent),
    ).toEqual(['Emma', 'Dracula']);
  });

  it('shows a message instead of an empty list', () => {
    render(<BookList books={[]} />);

    expect(screen.getByText('There are no books yet.')).toBeVisible();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });
});
