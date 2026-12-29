import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { test } from 'node:test'
import { current, solved, topics } from '../src/data/learning.ts'
import { now, updated } from '../src/data/now.ts'
import { books } from '../src/data/reading.ts'
import { lifts, totals, weeks } from '../src/data/training.ts'

test('now: the date is real and not in the future', () => {
  assert.match(updated, /^\d{4}-\d{2}-\d{2}$/)
  const time = Date.parse(`${updated}T00:00:00Z`)
  assert.ok(!Number.isNaN(time))
  // India is ahead of UTC, so allow one day
  assert.ok(time <= Date.now() + 24 * 60 * 60 * 1000, updated)
})

test('now: every item is complete', () => {
  assert.equal(new Set(now.map(({ label }) => label)).size, now.length)
  for (const { label, title, text, link, progress, training } of now) {
    assert.ok(label && title, label)
    // Short on purpose: nobody comes here to read a lot
    assert.ok(!text || text.length <= 80, `${label}: ${text?.length} characters`)
    if (link) assert.ok(link.href.startsWith('https://') || existsSync(`.${link.href}index.html`), label)
    if (progress) assert.ok(progress.done >= 0 && progress.done <= progress.total && progress.total > 0, label)
    if (training) assert.equal(new Set(training.week.map(({ day }) => day)).size, 7, label)
  }
})

test('learning: the numbers fit together', () => {
  for (const [name, done, total] of topics) assert.ok(done >= 0 && done <= total, name)
  const [, done] = topics.find(([name]) => name === current)
  assert.ok(solved.length <= done, `${solved.length} listed, ${done} done`)
})

test('reading: the chapter exists', () => {
  for (const { title, chapter } of books) if (chapter) assert.ok(chapter.number >= 1 && chapter.number <= chapter.total, title)
})

test('training: the weeks add up, and every line runs forward in time', () => {
  assert.equal(weeks.reduce((sum, [, count]) => sum + count, 0), totals.workouts)
  for (const { name, points } of lifts) {
    assert.ok(points.length > 1, name)
    points.forEach(([date], index) => assert.ok(!index || date >= points[index - 1][0], `${name}: ${date}`))
  }
})
