import { useBooks } from '../../hooks/useBooks';
import type { Book, NewBook } from '../../types';
import { BookList } from '../BookList/BookList';
import styles from './BookLibrary.module.css';

export interface BookLibraryProps {
  readonly initialBooks: readonly Book[];
  /** Supplies the next book to add. `addedCount` is how many have been added so far. */
  readonly getNewBook: (addedCount: number) => NewBook;
}

export function BookLibrary({ initialBooks, getNewBook }: BookLibraryProps) {
  const { books, addBook } = useBooks(initialBooks);

  const addedCount = books.length - initialBooks.length;
  const lastAddedBook = addedCount > 0 ? books.at(-1) : undefined;

  return (
    <div className={styles.library}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.addButton}
          onClick={() => {
            addBook(getNewBook(addedCount));
          }}
        >
          Add new book
        </button>
        {/* Always rendered: screen readers only announce changes to an existing region. */}
        <p role="status" className={styles.status}>
          {lastAddedBook &&
            `Added ${lastAddedBook.title}. The list now has ${String(books.length)} books.`}
        </p>
      </div>

      <BookList books={books} />
    </div>
  );
}
