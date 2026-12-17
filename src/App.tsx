import { BookLibrary } from './features/books';
import { getNewMockBook, mockBooks } from './features/books/data/mockBooks';

export function App() {
  return (
    <main>
      <h1>Book list</h1>
      <BookLibrary initialBooks={mockBooks} getNewBook={getNewMockBook} />
    </main>
  );
}
