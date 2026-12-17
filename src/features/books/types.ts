export interface Book {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly imageUrl?: string;
}

/** A book before it joins the list: the id is assigned when it is added. */
export type NewBook = Omit<Book, 'id'>;
