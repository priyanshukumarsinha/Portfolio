import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const tokens = (css, selector) => {
  const block = css.slice(css.indexOf(`\n${selector} {`)).split('\n}')[0]
  return Object.fromEntries([...block.matchAll(/--([\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, value]))
}

const css = read('src/index.css')
const themes = { light: tokens(css, ':root'), dark: tokens(css, '.dark') }

// [red, green, blue, opacity]
const parse = (value) =>
  value.startsWith('#')
    ? [...value.match(/\w\w/g).map((part) => parseInt(part, 16)), 1]
    : value.match(/[\d.]+/g).map((part, index) => (index === 3 ? part / 100 : Number(part)))
const over = ([r, g, b, a], back) => [r, g, b].map((part, index) => part * a + back[index] * (1 - a))
const light = (rgb) => {
  const [r, g, b] = rgb.map((part) => (part / 255 <= 0.03928 ? part / 255 / 12.92 : ((part / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05)

test('every colour token has a light and a dark value', () => {
  assert.deepEqual(Object.keys(themes.dark), Object.keys(themes.light).filter((name) => name !== 'radius'))
})

test('text can be read in both themes, on the page and on a card', () => {
  for (const [theme, all] of Object.entries(themes)) {
    const page = parse(all.background)
    for (const back of [page, over(parse(all.surface), page)])
      for (const name of Object.keys(all).filter((token) => /^(foreground|destructive-foreground)/.test(token)))
        assert.ok(contrast(over(parse(all[name]), back), back) >= 4.5, `${theme}: ${name}`)
    // 3 to 1 is enough for large words
    assert.ok(contrast(parse(all['highlight-text']), page) >= 3, `${theme}: highlight-text`)
    assert.ok(contrast(parse(all['primary-foreground']), parse(all.primary)) >= 4.5, `${theme}: button`)
  }
})

test('components use tokens, not colours of their own', () => {
  const raw = /(?:-|["'\s])(?:white|black)(?:\/|["'\s])(?!-)|-\[(?:#|rgb)|["']#[\da-f]{3,8}["']|-(?:gray|neutral|zinc|green|red|blue|amber|purple|yellow)-\d/i
  for (const file of globSync('src/**/*.tsx', { cwd: new URL('..', import.meta.url), exclude: (name) => String(name).endsWith('ui') }))
    read(file).split('\n').forEach((line, index) => assert.doesNotMatch(line, raw, `${file}:${index + 1}`))
})

test('every page reads the chosen theme before it is drawn', () => {
  for (const file of globSync(['index.html', 'now/**/*.html', 'projects/*.html', 'playground/*.html', 'public/mini-apps/*.html'], { cwd: new URL('..', import.meta.url) }))
    assert.match(read(file), /<script src="\/theme\.js"><\/script>/, file)
})

test('the dock is on every page, with the same links', () => {
  for (const file of ['src/App.tsx', 'src/now/Now.tsx', 'src/now/pages/Page.tsx', 'src/project/ProjectPage.tsx', 'src/playground/Playground.tsx'])
    assert.match(read(file), /<DockElement \/>/, file)
  for (const file of globSync('public/mini-apps/*.html', { cwd: new URL('..', import.meta.url) }))
    assert.match(read(file), /<script type="module" src="dock\.js"><\/script>/, file)

  const site = [...read('src/DockElement.tsx').matchAll(/(?:href|url): "([^"]+)"/g)].map(([, href]) => href)
  const plain = [...read('public/mini-apps/dock.js').matchAll(/href: '([^']+)'/g)].map(([, href]) => href)
  assert.equal(site.length, 5)
  assert.deepEqual(plain, site)
})
