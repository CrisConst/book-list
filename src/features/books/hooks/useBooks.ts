import { useCallback, useState } from 'react';
import type { Book, NewBook } from '../types';

interface UseBooksResult {
  readonly books: readonly Book[];
  readonly addBook: (newBook: NewBook) => void;
}

/** Owns the in-memory list. Swap its internals for an API without touching the UI. */
export function useBooks(initialBooks: readonly Book[] = []): UseBooksResult {
  const [books, setBooks] = useState(initialBooks);

  const addBook = useCallback((newBook: NewBook) => {
    const book: Book = { ...newBook, id: crypto.randomUUID() };
    setBooks((current) => [...current, book]);
  }, []);

  return { books, addBook };
}
