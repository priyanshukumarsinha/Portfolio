export interface Post {
  // the words of the post, as they are on LinkedIn
  text: string
  date: string
  href: string
}

// Newest first. LinkedIn has no public feed, so posts are added here by hand.
// A post that names a project also shows up on the page of that project
export const posts: Post[] = []
