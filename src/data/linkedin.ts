import saved from './posts.json' with { type: 'json' }

export interface Post {
  title: string
  // the start of the post, after its title
  text: string
  date: string
  href: string
  likes: number
  // the projects that the whole post names
  projects: string[]
}

// My LinkedIn posts, newest first. scripts/content.mjs writes posts.json
export const posts: Post[] = saved
