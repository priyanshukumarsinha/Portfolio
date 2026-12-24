export interface Project {
  title: string
  description: string
  link: string
  imageUrl: string
  tags: string[]
  liveLink: string
  // a page where visitors can try it, shown as a button on the card
  tryLink?: string
}

const repo = (name: string) => `https://github.com/priyanshukumarsinha/${name}`
const image = (name: string) =>
  `https://raw.githubusercontent.com/priyanshukumarsinha/${name}/main/project.png`

// Kept in the code on purpose. Reading pinned repositories from the browser
// needs a GitHub token, and anything the browser can read is public.
export const projects: Project[] = [
  {
    title: 'Vichaar',
    description:
      'A full-stack blogging platform with accounts, a rich-text editor, public profiles and a REST API.',
    link: repo('Vichaar'),
    imageUrl: image('Vichaar'),
    tags: ['React.js', 'TypeScript', 'Hono', 'PostgreSQL'],
    liveLink: 'https://vichaar-rose.vercel.app/',
  },
  {
    title: 'SchedLang',
    description:
      'A small language for describing real-time tasks, with a lexer, an LL(1) parser and checks on priorities and deadlines.',
    link: repo('SchedLang'),
    imageUrl: image('SchedLang'),
    tags: ['C++', 'Compiler Design'],
    liveLink: repo('SchedLang'),
    tryLink: '/playground/#schedlang',
  },
  {
    title: 'HTTP Server',
    description: 'A web server written in C with sockets, URL routes and a pool of worker threads.',
    link: repo('HTTP-Server'),
    imageUrl: image('HTTP-Server'),
    tags: ['C', 'Sockets', 'POSIX Threads'],
    liveLink: repo('HTTP-Server'),
  },
  {
    title: 'WebShield',
    description:
      'A team project that checks a domain using DNS, WHOIS, TLS, Safe Browsing and VirusTotal. In progress.',
    link: repo('WebShield'),
    imageUrl: image('WebShield'),
    tags: ['TypeScript', 'React.js', 'Node.js'],
    liveLink: repo('WebShield'),
  },
  {
    title: 'AutoLang',
    description:
      'A small language for automotive control programs, with a lexer, a parser and a type checker. In progress.',
    link: repo('AutoLang'),
    imageUrl: image('AutoLang'),
    tags: ['C++', 'Type Checking'],
    liveLink: repo('AutoLang'),
    tryLink: '/playground/#autolang',
  },
  {
    title: 'Restaurant App',
    description: 'A food ordering site with a live menu, a saved cart and Google sign-in. In progress.',
    link: repo('restarurantapp'),
    imageUrl: image('restarurantapp'),
    tags: ['React.js', 'Redux Toolkit', 'Firebase'],
    liveLink: repo('restarurantapp'),
  },
]
