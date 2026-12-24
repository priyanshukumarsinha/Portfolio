export interface Project {
  title: string
  description: string
  // how it is built, in the order worth reading
  details: string[]
  tags: string[]
  link: string
  imageUrl: string
  // shown as a label, so nobody mistakes unfinished work for finished work
  status?: 'In progress' | 'Team project'
  // a page where visitors can use it. Only for addresses that were opened and work
  action?: { label: 'Open' | 'Try it'; href: string }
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
    details: [
      'The site is React and TypeScript on Vercel. The API is Hono on Cloudflare Workers, with Prisma and PostgreSQL.',
      'Posts are saved as blocks of data from Editor.js, not as one piece of HTML.',
      'In review: version 1, with search, drafts, saved posts and answers to questions from published posts, with sources.',
    ],
    link: repo('Vichaar'),
    imageUrl: image('Vichaar'),
    tags: ['React.js', 'TypeScript', 'Hono', 'PostgreSQL', 'Cloudflare Workers'],
    action: { label: 'Open', href: 'https://vichaar-rose.vercel.app/' },
  },
  {
    title: 'SchedLang',
    description:
      'A small language for describing real-time tasks. It shows when each task runs and which deadlines are missed.',
    details: [
      'Written from scratch: a lexer, an LL(1) recursive descent parser, a syntax tree and a scheduler.',
      'Compares two methods, highest priority first and earliest deadline first, on the same tasks.',
      'Tested against a second scheduler written in a different way, with 400 random programs.',
    ],
    link: repo('SchedLang'),
    imageUrl: image('SchedLang'),
    tags: ['C++', 'Compiler Design', 'Scheduling'],
    action: { label: 'Try it', href: '/playground/#schedlang' },
  },
  {
    title: 'HTTP Server',
    description: 'A web server written in C with sockets and threads, and no libraries. It serves the files in any folder.',
    details: [
      'A pool of worker threads takes clients from a queue, guarded by a lock and a condition variable.',
      'Blocks every path that leads outside its folder, and drops clients that stay silent.',
      'Load tested with 1,000 clients at once and no errors. The server and the test shared one 2-core machine.',
    ],
    link: repo('HTTP-Server'),
    imageUrl: image('HTTP-Server'),
    tags: ['C', 'Sockets', 'POSIX Threads', 'Docker'],
  },
  {
    title: 'RainCheck',
    description:
      'Works out whether collecting rainwater is worth it for a home, from its roof, its tank and its local rain. Built with Sneha.',
    status: 'In progress',
    details: [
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
    description:
      'Checks how risky a website looks, using DNS, WHOIS, TLS, Safe Browsing and VirusTotal, and explains the score.',
    status: 'In progress',
    details: [
      'A hackathon project, built in a team.',
      'In review: a reason for every point, and "could not check" when a source fails, instead of a guess.',
      'In review: the scanner refuses private addresses, so it cannot be used to reach the server it runs on.',
    ],
    link: repo('WebShield'),
    imageUrl: image('WebShield'),
    tags: ['React.js', 'TypeScript', 'Node.js', 'Express.js'],
  },
  {
    title: 'AutoLang',
    description:
      'A small language for how a car should react to its sensors. It checks a program, then runs it step by step.',
    status: 'Team project',
    details: [
      'A lexer, a parser, a type checker and an interpreter, written in C++17 with Utkarsh Khare.',
      'A whole number can go into a decimal, but not the other way round. Mistakes are shown with their line.',
      'Tested with 400 random programs, compared with the same sums in Python.',
    ],
    link: repo('AutoLang'),
    imageUrl: image('AutoLang'),
    tags: ['C++', 'Type Checking', 'Interpreter'],
    action: { label: 'Try it', href: '/playground/#autolang' },
  },
  {
    title: 'SignalLang',
    description:
      'A small language for signal formulas. It turns them into simple steps, then makes the steps shorter without changing the result.',
    details: [
      'Produces three-address code and removes the steps that nothing uses. Its example goes from 14 steps to 5.',
      'A run option compares the results before and after the clean-up.',
      'Tested with 302 random programs that match Python exactly.',
    ],
    link: repo('SignalLang'),
    imageUrl: image('SignalLang'),
    tags: ['C++', 'Compiler Design', 'Optimization'],
    action: { label: 'Try it', href: '/playground/#signallang' },
  },
  {
    title: 'SensorLang',
    description:
      'A tiny language for sensor scripts. Its compiler writes a C++ program that builds and runs.',
    details: [
      'A first compiler with every stage in place: lexer, parser and code output.',
      'Reports all mistakes together, each with its line, instead of stopping at the first.',
      'The tests build and run the C++ that it writes.',
    ],
    link: repo('SensorLang'),
    imageUrl: image('SensorLang'),
    tags: ['C++', 'Code Generation'],
    action: { label: 'Try it', href: '/playground/#sensorlang' },
  },
  {
    title: 'Repeat',
    description: 'A calm reader for dev.to articles, without the feed and the noise around them.',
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
    description: 'A food ordering site with a live menu, a saved cart and Google sign-in.',
    status: 'In progress',
    details: [
      'Redux Toolkit holds the cart. Firebase holds the menu and the accounts.',
      'In review: orders with payment on delivery, order history and a page for the owner.',
    ],
    link: repo('restarurantapp'),
    imageUrl: image('restarurantapp'),
    tags: ['React.js', 'Redux Toolkit', 'Firebase'],
  },
]
