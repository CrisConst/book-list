import type { Book, NewBook } from '../types';

/** Covers each state the UI has to handle, so all of them are visible on first load. */
export const mockBooks: readonly Book[] = [
  {
    id: 'book-1',
    title: 'Pride and Prejudice',
    description:
      'Elizabeth Bennet and Mr Darcy misjudge each other, then slowly learn how wrong they were.',
    imageUrl: '/covers/pride-and-prejudice.svg',
  },
  {
    // No image: shows the placeholder cover.
    id: 'book-2',
    title: 'Frankenstein',
    description:
      'A young scientist creates a living being and refuses to take care of it.',
  },
  {
    // The file does not exist: shows the "Image unavailable" message.
    id: 'book-3',
    title: 'Moby-Dick',
    description:
      'Captain Ahab hunts the white whale that took his leg, whatever the cost.',
    imageUrl: '/covers/missing-file.svg',
  },
  {
    // No description: shows no toggle.
    id: 'book-4',
    title: 'The Time Machine',
    imageUrl: '/covers/the-time-machine.svg',
  },
];

const FALLBACK_BOOK: NewBook = { title: 'Untitled book' };

const newMockBooks: readonly NewBook[] = [
  {
    title: 'Dracula',
    description:
      'Letters and diaries record a count’s journey from Transylvania to England.',
    imageUrl: '/covers/dracula.svg',
  },
  {
    title: 'Jane Eyre',
    description: 'A governess falls in love with her employer, who is hiding a secret.',
  },
  {
    title: 'Treasure Island',
    description: 'A boy finds a pirate map and sails off with a crew he cannot trust.',
    imageUrl: '/covers/treasure-island.svg',
  },
];

/** Returns the mock book for the nth click of the add button, starting again at the end. */
export function getNewMockBook(index: number): NewBook {
  return newMockBooks[index % newMockBooks.length] ?? FALLBACK_BOOK;
}
