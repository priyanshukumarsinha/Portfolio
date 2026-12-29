import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { matches, projects } from '../src/data/projects.ts'
import { posts } from '../src/data/linkedin.ts'
import { otherArticles, writingAbout } from '../src/data/writing.ts'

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

test('projects: every page has its video and its repository', () => {
  assert.equal(new Set(projects.map(({ slug }) => slug)).size, projects.length)
  for (const { slug, title, imageUrl } of projects) {
    assert.match(slug, /^[a-z]+(-[a-z]+)*$/, title)
    assert.ok(existsSync(`public/videos/${slug}.mp4`), title)
    assert.ok(imageUrl.startsWith('/') && existsSync(`public${imageUrl}`), title)
    const { tree, commits, languages, readme } = JSON.parse(readFileSync(`public/repos/${slug}.json`, 'utf8'))
    assert.ok(tree.count > 0 && languages.length > 0, title)
    assert.ok(commits.length > 0, title)
    commits.forEach(([month, count], index) => {
      assert.match(month, /^\d{4}-(0[1-9]|1[0-2])$/, title)
      assert.ok(count > 0 && (!index || month > commits[index - 1][0]), `${title}: ${month}`)
    })
    assert.doesNotMatch(readme, /<script|<img|javascript:|\son\w+=/i, title)
    // settings files can hold real keys, so they are never listed
    assert.doesNotMatch(JSON.stringify(tree), /\.env/, title)
  }
})

test('projects: writing is matched by the name of the project', () => {
  const find = (name) => projects.find(({ title }) => title === name)
  assert.ok(matches(find('RainCheck'), 'We showed raincheck at a conference'))
  assert.ok(matches(find('HTTP Server'), 'my HTTP-server in C'))
  assert.ok(!matches(find('Repeat'), 'repeat this step'))
  assert.ok(!matches(find('AutoLang'), 'autolanguage'))
  assert.ok(writingAbout(find('WebShield')).some(({ from }) => from === 'Article'))
  assert.ok(otherArticles(find('WebShield'), 3).every(({ title }) => !title.includes('WebShield')))
})

test('LinkedIn: every post can be read and opened, newest first', () => {
  const slugs = projects.map(({ slug }) => slug)
  posts.forEach(({ title, text, date, href, projects: named }, index) => {
    assert.ok(title && title.length <= 111, title)
    assert.ok(text.length <= 181, title)
    // no bold or italic letters from Unicode. The dots of a shortened text are fine
    const words = `${title}${text}`.replaceAll('…', '')
    assert.equal(words, words.normalize('NFKC'), title)
    assert.doesNotMatch(`${title}${text}`, /<[a-z]|&[a-z]+;/i, title)
    assert.match(href, /^https:\/\/www\.linkedin\.com\/feed\/update\/urn:li:activity:\d+\/$/, title)
    assert.ok(!index || date <= posts[index - 1].date, title)
    assert.ok(named.every((slug) => slugs.includes(slug)), title)
  })
})
