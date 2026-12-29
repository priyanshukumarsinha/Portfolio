export type NowDrawing = 'blocks' | 'tree' | 'book' | 'week'

export interface NowItem {
  label: string
  title: string
  text: string
  link?: { label: string; href: string }
  // what is being worked on, ticked when it is finished
  tasks?: { text: string; done?: boolean }[]
  progress?: { done: number; total: number }
  week?: { day: string; plan: string; rest?: boolean }[]
  // the small drawing beside the title
  drawing: NowDrawing
}

// The day this list was last checked, as YYYY-MM-DD
export const updated = '2026-12-29'

export const now: NowItem[] = [
  {
    label: 'Building',
    title: 'Vichaar, my blogging platform',
    drawing: 'blocks',
    text: 'I am going back through all of it and fixing it one piece at a time, the front end first. The plan is two hours a night, until nothing is half done.',
    tasks: [
      { text: 'Profile changes that do not save' },
      { text: 'Three copies of the same update code, to become one' },
      { text: 'An email pop-up that closes before you can read the error' },
      { text: 'A profile page that disappears when only its posts fail to load' },
    ],
    link: { label: 'Follow it on GitHub', href: 'https://github.com/priyanshukumarsinha/Vichaar/issues/8' },
  },
  {
    label: 'Learning',
    title: 'Binary trees',
    drawing: 'tree',
    text: "One to three problems a day from Striver's A2Z sheet. I solve them on paper first and type them later.",
    progress: { done: 226, total: 495 },
  },
  {
    label: 'Reading',
    title: "Harry Potter and the Philosopher's Stone",
    drawing: 'book',
    text: 'In English this time, and I am on chapter 3, The Letters from No One. I first read it in Hindi, as a child.',
  },
  {
    label: 'Training',
    title: 'Five days a week',
    drawing: 'week',
    text: 'Each day has its own job, and I log every set. The small win this week: 10 full push-ups in a row, up from 7.',
    week: [
      { day: 'Monday', plan: 'Core and push-ups' },
      { day: 'Tuesday', plan: 'Chest and biceps' },
      { day: 'Wednesday', plan: 'Back and triceps' },
      { day: 'Thursday', plan: 'Rest', rest: true },
      { day: 'Friday', plan: 'Shoulders and legs' },
      { day: 'Saturday', plan: 'Chest and back' },
      { day: 'Sunday', plan: 'Rest', rest: true },
    ],
  },
]
