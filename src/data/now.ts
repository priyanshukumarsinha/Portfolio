export interface NowItem {
  label: string
  title: string
  text: string
  link?: { label: string; href: string }
  progress?: { done: number; total: number }
  // a small drawing that goes with the item
  drawing?: 'tree'
}

// The day this list was last checked, as YYYY-MM-DD
export const updated = '2026-12-29'

export const now: NowItem[] = [
  {
    label: 'Building',
    title: 'Vichaar, my blogging platform',
    text: 'I am going back through all of it and fixing it one piece at a time, the front end first. The plan is two hours a night, until nothing is half done.',
    link: { label: 'See the code', href: 'https://github.com/priyanshukumarsinha/Vichaar' },
  },
  {
    label: 'Learning',
    title: 'Binary trees',
    text: "One to three problems a day from Striver's A2Z sheet. I solve them on paper first and type them later.",
    progress: { done: 226, total: 495 },
    drawing: 'tree',
  },
  {
    label: 'Reading',
    title: "Harry Potter and the Philosopher's Stone",
    text: 'In English this time. I first read it in Hindi, as a child.',
  },
  {
    label: 'Training',
    title: 'Five days a week',
    text: 'Core and push-ups on Mondays, weights on the other four. Thursdays and Sundays are for rest.',
  },
]
