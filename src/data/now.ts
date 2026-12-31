import { books } from './reading.ts'
import { topics } from './learning.ts'

export type NowDrawing = 'blocks' | 'tree' | 'dumbbell'

export interface NowItem {
  label: string
  title: string
  text?: string
  link?: { label: string; href: string }
  // what is being worked on, ticked when it is finished
  tasks?: { text: string; done?: boolean }[]
  progress?: { done: number; total: number }
  training?: {
    // what got better, and what it was before
    wins: { value: number; unit?: string; label: string; before: string }[]
    winsTitle: string
    // Monday to Sunday
    week: { day: string; plan: string; moves: string; rest?: boolean }[]
  }
  // the small drawing beside the title
  drawing?: NowDrawing
  chapter?: { number: number; total: number; name: string }
}

// The day this list was last checked, as YYYY-MM-DD
export const updated = '2026-12-31'

export const now: NowItem[] = [
  {
    label: 'Building',
    title: 'Vichaar',
    drawing: 'blocks',
    text: 'My blogging platform. Two hours a night, until nothing is half done.',
    tasks: [
      { text: 'Profile changes that do not save', done: true },
      { text: 'Three copies of one function', done: true },
      { text: 'An email pop-up that hides its error', done: true },
      { text: 'A profile page that vanishes', done: true },
    ],
    link: { label: 'Follow it on GitHub', href: 'https://github.com/priyanshukumarsinha/Vichaar/issues/8' },
  },
  {
    label: 'Learning',
    title: 'Binary trees',
    drawing: 'tree',
    text: 'On paper first, then in code.',
    progress: {
      done: topics.reduce((sum, [, done]) => sum + done, 0),
      total: topics.reduce((sum, [, , total]) => sum + total, 0),
    },
    link: { label: 'See the tree', href: '/now/learning/' },
  },
  {
    label: 'Reading',
    title: "Harry Potter and the Philosopher's Stone",
    text: 'In English, this time.',
    chapter: books[0].chapter,
    link: { label: 'My bookshelf', href: '/now/reading/' },
  },
  {
    label: 'Training',
    title: 'Five days a week',
    drawing: 'dumbbell',
    link: { label: 'All my progress', href: '/now/training/' },
    training: {
      winsTitle: 'Best sets since September',
      wins: [
        { value: 10, label: 'push-ups in a row', before: 'was 5' },
        { value: 120, unit: 'kg', label: 'leg press', before: 'was 15 kg' },
        { value: 40, unit: 'kg', label: 'incline bench', before: 'was 20 kg' },
      ],
      week: [
        { day: 'Monday', plan: 'Core and push-ups', moves: 'Push-ups, pike holds, dead hangs, planks and leg raises' },
        { day: 'Tuesday', plan: 'Chest and biceps', moves: 'Incline bench, chest fly, bench press, pullovers and curls' },
        { day: 'Wednesday', plan: 'Back and triceps', moves: 'Lat pulldown, cable row, back extensions and pressdowns' },
        { day: 'Thursday', plan: 'Rest', moves: 'No gym', rest: true },
        { day: 'Friday', plan: 'Shoulders and legs', moves: 'Shoulder press, lateral raises, lunges, squats and leg press' },
        { day: 'Saturday', plan: 'Chest and back', moves: 'Dumbbell presses, chest fly, lat pulldown and cable row' },
        { day: 'Sunday', plan: 'Rest', moves: 'No gym', rest: true },
      ],
    },
  },
]
