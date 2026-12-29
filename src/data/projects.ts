export interface Project {
  title: string
  // the address of its page: /projects/<slug>/, and the name of its video in public/videos
  slug: string
  // one short line, 50 characters at most
  description: string
  // how it is built, in the order worth reading
  details: string[]
  tags: string[]
  link: string
  // in public/projects. Some office networks block GitHub, so photos are never loaded from there
  imageUrl: string
  // shown as a label, so nobody mistakes unfinished work for finished work
  status?: 'In progress' | 'Team project'
  // a page where visitors can use it. Only for addresses that were opened and work
  action?: { label: 'Open' | 'Try it'; href: string }
  // what to look for in articles and posts, when the title is too common a word
  words?: string[]
  // said under the video, when it does not show the code on main
  videoNote?: string
}

// Does this text name the project?
export const matches = ({ title, words = [title] }: Project, text: string) =>
  words.some((word) => new RegExp(`\\b${word.replace(/[\s-]+/g, '[\\s-]*')}\\b`, 'i').test(text))

const repo = (name: string) => `https://github.com/priyanshukumarsinha/${name}`

// Kept in the code on purpose. Reading pinned repositories from the browser
// needs a GitHub token, and anything the browser can read is public.
export const projects: Project[] = [
  {
    title: 'Vichaar',
    slug: 'vichaar',
    description: 'A full-stack blogging platform.',
    details: [
      'The site is React and TypeScript on Vercel. The API is Hono on Cloudflare Workers, with Prisma and PostgreSQL.',
      'Posts are saved as blocks of data from Editor.js, not as one piece of HTML.',
    ],
    link: repo('Vichaar'),
    imageUrl: '/projects/vichaar.jpg',
    tags: ['React.js', 'TypeScript', 'Hono', 'PostgreSQL', 'Cloudflare Workers'],
    action: { label: 'Open', href: 'https://vichaar-rose.vercel.app/' },
  },
  {
    title: 'SchedLang',
    slug: 'schedlang',
    description: 'A command line tool that finds late tasks.',
    details: [
      'Give it a file of real-time tasks. It prints when each one runs and which one is late.',
      'Written from scratch: a lexer, an LL(1) recursive descent parser, a syntax tree and a scheduler.',
      'Compares two methods, highest priority first and earliest deadline first, on the same tasks.',
      'Tested against a second scheduler written in a different way, with 400 random programs.',
    ],
    link: repo('SchedLang'),
    imageUrl: '/projects/schedlang.jpg',
    tags: ['C++', 'Command Line', 'Compiler Design', 'Scheduling'],
    action: { label: 'Try it', href: 'https://schedlang.vercel.app/' },
  },
  {
    title: 'HTTP Server',
    slug: 'http-server',
    description: 'A web server in plain C, with no libraries.',
    details: [
      'A pool of worker threads takes clients from a queue, guarded by a lock and a condition variable.',
      'Blocks every path that leads outside its folder, and drops clients that stay silent.',
      'Load tested with 1,000 clients at once and no errors. The server and the test shared one 2-core machine.',
    ],
    link: repo('HTTP-Server'),
    imageUrl: '/projects/http-server.jpg',
    tags: ['C', 'Sockets', 'POSIX Threads', 'Docker'],
  },
  {
    title: 'RainCheck',
    slug: 'raincheck',
    videoNote: 'The video shows the version in review.',
    description: 'Is collecting rainwater worth it for your home?',
    status: 'In progress',
    details: [
      'Built with Sneha.',
      'Follows the tank day by day over ten years of real rainfall for the exact place.',
      'The score decides the result. The AI only explains it, and its key stays on the server.',
      'In review: the version shown here, with saved reports and a roof you can draw on a map.',
    ],
    link: repo('RainCheck'),
    imageUrl: '/projects/raincheck.jpg',
    tags: ['Next.js', 'TypeScript', 'Leaflet', 'Gemini'],
  },
  {
    title: 'WebShield',
    slug: 'webshield',
    videoNote: 'The video shows the version in review.',
    description: 'How risky does this website look?',
    status: 'In progress',
    details: [
      'A hackathon project, built in a team.',
      'In review: a reason for every point, and "could not check" when a source fails, instead of a guess.',
      'In review: the scanner refuses private addresses, so it cannot be used to reach the server it runs on.',
    ],
    link: repo('WebShield'),
    imageUrl: '/projects/webshield.jpg',
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js'],
  },
  {
    title: 'AutoLang',
    slug: 'autolang',
    description: 'A language for how cars react to their sensors.',
    status: 'Team project',
    details: [
      'A lexer, a parser, a type checker and an interpreter, written in C++17 with Utkarsh Khare.',
      'A whole number can go into a decimal, but not the other way round. Mistakes are shown with their line.',
      'Tested with 400 random programs, compared with the same sums in Python.',
    ],
    link: repo('AutoLang'),
    imageUrl: '/projects/autolang.jpg',
    tags: ['C++', 'Type Checking', 'Interpreter'],
    action: { label: 'Try it', href: '/playground/#autolang' },
  },
  {
    title: 'SignalLang',
    slug: 'signallang',
    description: 'Signal formulas, in fewer steps.',
    details: [
      'Produces three-address code and removes the steps that nothing uses. Its example goes from 14 steps to 5.',
      'A run option compares the results before and after the clean-up.',
      'Tested with 302 random programs that match Python exactly.',
    ],
    link: repo('SignalLang'),
    imageUrl: '/projects/signallang.jpg',
    tags: ['C++', 'Compiler Design', 'Optimization'],
    action: { label: 'Try it', href: '/playground/#signallang' },
  },
  {
    title: 'SensorLang',
    slug: 'sensorlang',
    description: 'Sensor scripts, turned into C++.',
    details: [
      'A first compiler with every stage in place: lexer, parser and code output.',
      'Reports all mistakes together, each with its line, instead of stopping at the first.',
      'The tests build and run the C++ that it writes.',
    ],
    link: repo('SensorLang'),
    imageUrl: '/projects/sensorlang.jpg',
    tags: ['C++', 'Code Generation'],
    action: { label: 'Try it', href: '/playground/#sensorlang' },
  },
  {
    title: 'Repeat',
    slug: 'repeat',
    words: ['repeat app', 'repeat reader', 'repeat-seven'],
    description: 'dev.to articles, without the noise.',
    status: 'In progress',
    details: [
      'Reads articles from the public dev.to API in the browser. There is no server and no account.',
      'In review: open any author, save articles and continue from the same place later.',
    ],
    link: repo('Repeat'),
    imageUrl: '/projects/repeat.jpg',
    tags: ['React.js', 'TypeScript', 'Vite'],
    action: { label: 'Open', href: 'https://repeat-seven.vercel.app/' },
  },
  {
    title: 'Restaurant App',
    slug: 'restaurant',
    description: 'Food ordering with a live menu.',
    status: 'In progress',
    details: [
      'Redux Toolkit holds the cart. Firebase holds the menu and the accounts.',
      'In review: orders with payment on delivery, order history and a page for the owner.',
    ],
    link: repo('restarurantapp'),
    imageUrl: '/projects/restaurant.jpg',
    tags: ['React.js', 'Redux Toolkit', 'Firebase'],
  },
]
