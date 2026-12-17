import styles from './App.module.css';
import { BookLibrary } from './features/books';
import { getNewMockBook, mockBooks } from './features/books/data/mockBooks';

export function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Book list</h1>
      <BookLibrary initialBooks={mockBooks} getNewBook={getNewMockBook} />
    </main>
  );
}
