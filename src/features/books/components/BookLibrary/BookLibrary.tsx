import { useBooks } from '../../hooks/useBooks';
import type { Book, NewBook } from '../../types';
import { BookList } from '../BookList/BookList';
import styles from './BookLibrary.module.css';

export interface BookLibraryProps {
  readonly initialBooks: readonly Book[];
  readonly getNewBook: (addedCount: number) => NewBook;
}

export function BookLibrary({ initialBooks, getNewBook }: BookLibraryProps) {
  const { books, addedBooks, addBook } = useBooks(initialBooks);
  const lastAddedBook = addedBooks.at(-1);

  return (
    <div className={styles.library}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.addButton}
          onClick={() => {
            addBook(getNewBook(addedBooks.length));
          }}
        >
          Add new book
        </button>
        <p role="status" className={styles.status}>
          {lastAddedBook &&
            `Added ${lastAddedBook.title}. The list now has ${String(books.length)} books.`}
        </p>
      </div>

      <BookList books={books} />
    </div>
  );
}
