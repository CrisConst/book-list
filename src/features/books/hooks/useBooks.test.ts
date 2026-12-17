import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Book } from '../types';
import { useBooks } from './useBooks';

const initialBooks: readonly Book[] = [{ id: 'book-1', title: 'Emma' }];

describe('useBooks', () => {
  it('starts empty when no books are given', () => {
    const { result } = renderHook(() => useBooks());

    expect(result.current.books).toEqual([]);
  });

  it('starts with the books it is given', () => {
    const { result } = renderHook(() => useBooks(initialBooks));

    expect(result.current.books).toEqual(initialBooks);
  });

  it('adds a new book to the end of the list', () => {
    const { result } = renderHook(() => useBooks(initialBooks));

    act(() => {
      result.current.addBook({ title: 'Dracula', description: 'A gothic novel.' });
    });

    expect(result.current.books).toEqual([
      { id: 'book-1', title: 'Emma' },
      {
        id: expect.any(String) as string,
        title: 'Dracula',
        description: 'A gothic novel.',
      },
    ]);
  });

  it('gives every book a unique id, even when the same book is added twice in one update', () => {
    const { result } = renderHook(() => useBooks(initialBooks));

    act(() => {
      result.current.addBook({ title: 'Dracula' });
      result.current.addBook({ title: 'Dracula' });
    });

    const ids = result.current.books.map((book) => book.id);
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(3);
  });

  it('returns a new array instead of changing the existing one', () => {
    const { result } = renderHook(() => useBooks(initialBooks));
    const before = result.current.books;

    act(() => {
      result.current.addBook({ title: 'Dracula' });
    });

    expect(result.current.books).not.toBe(before);
    expect(before).toHaveLength(1);
    expect(initialBooks).toHaveLength(1);
  });
});
