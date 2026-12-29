import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { projects } from '../src/data/projects.ts'

test('projects: every picture and page on this site exists', () => {
  const playground = readFileSync('src/playground/languages.ts', 'utf8')
  for (const { title, imageUrl, action } of projects) {
    if (imageUrl.startsWith('/')) assert.ok(existsSync(`public${imageUrl}`), `${title}: ${imageUrl}`)
    if (action?.href.endsWith('.html')) assert.ok(existsSync(`public${action.href}`), `${title}: ${action.href}`)
    if (action?.href.startsWith('/playground/#')) assert.ok(playground.includes(`id: '${action.href.split('#')[1]}'`), `${title}: ${action.href}`)
  }
})

test('projects: each one is described in one short line', () => {
  for (const { title, description } of projects) assert.ok(description.length <= 50, `${title}: ${description.length} characters`)
})

test('projects: each one says how it works, and links to its code', () => {
  assert.equal(new Set(projects.map(({ title }) => title)).size, projects.length)
  for (const { title, details, link, tags } of projects) {
    assert.ok(details.length >= 2 && tags.length > 0, title)
    assert.match(link, /^https:\/\/github\.com\/priyanshukumarsinha\/\w/, title)
  }
})
