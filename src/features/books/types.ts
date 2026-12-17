export interface Book {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly imageUrl?: string;
}

export type NewBook = Omit<Book, 'id'>;
