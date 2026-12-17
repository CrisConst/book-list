import { useState } from 'react';
import type { Book, NewBook } from '../types';

export function useBooks(initialBooks: readonly Book[]) {
  const [addedBooks, setAddedBooks] = useState<readonly Book[]>([]);

  function addBook(newBook: NewBook) {
    const book: Book = { ...newBook, id: crypto.randomUUID() };
    setAddedBooks((current) => [...current, book]);
  }

  return { books: [...initialBooks, ...addedBooks], addedBooks, addBook };
}
