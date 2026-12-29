import assert from 'node:assert/strict'
import { test } from 'node:test'
import { now, updated } from '../src/data/now.ts'

test('now: the date is real and not in the future', () => {
  assert.match(updated, /^\d{4}-\d{2}-\d{2}$/)
  const time = Date.parse(`${updated}T00:00:00Z`)
  assert.ok(!Number.isNaN(time))
  // India is ahead of UTC, so allow one day
  assert.ok(time <= Date.now() + 24 * 60 * 60 * 1000, updated)
})

test('now: every item is complete', () => {
  assert.equal(new Set(now.map(({ label }) => label)).size, now.length)
  for (const { label, title, text, link, progress, week } of now) {
    assert.ok(label && title && text, label)
    if (link) assert.match(link.href, /^https:\/\//, label)
    if (progress) assert.ok(progress.done >= 0 && progress.done <= progress.total && progress.total > 0, label)
    if (week) assert.equal(new Set(week.map(({ day }) => day)).size, 7, label)
  }
})
