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
    note: 'Reading it now, for the first time in English.',
    chapter: { number: 3, total: 17, name: 'The Letters from No One' },
  },
  {
    title: "Harry Potter and the Philosopher's Stone",
    author: 'J.K. Rowling',
    language: 'Hindi',
    note: 'The one I read as a child. I have ordered a copy.',
  },
]
