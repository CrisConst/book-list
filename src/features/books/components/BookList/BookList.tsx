import type { Book } from '../../types';
import { BookItem } from '../BookItem/BookItem';
import styles from './BookList.module.css';

export interface BookListProps {
  readonly books: readonly Book[];
}

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return <p className={styles.empty}>There are no books yet.</p>;
  }

  return (
    <ul className={styles.list} aria-label="Books">
      {books.map(({ id, title, description, imageUrl }) => (
        <li key={id}>
          <BookItem title={title} description={description} imageUrl={imageUrl} />
        </li>
      ))}
    </ul>
  );
}
