export interface Book {
  title: string
  author: string
  language: string
  note: string
  // set while I am reading it
  chapter?: { number: number; total: number; name: string }
}

// Newest first. To add a book, copy a block
export const books: Book[] = [
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: 'J.K. Rowling',
    language: 'English',
    note: 'Reading now',
    chapter: { number: 7, total: 17, name: 'The Sorting Hat' },
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: 'J.K. Rowling',
    language: 'Hindi',
    note: 'Read as a child',
  },
]
