import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { POST } from '../api/schedlang.js'

const ask = async (body) => {
  const reply = await POST(new Request('http://localhost/api/schedlang', { method: 'POST', body }))
  return { status: reply.status, isAnswer: reply.headers.get('X-SchedLang') === 'yes', text: await reply.text() }
}
const load = (name, value) => new Function(`${readFileSync(`public/schedlang/${name}.js`, 'utf8')};return ${value}`)()
const isLinux = process.platform === 'linux' && process.arch === 'x64'

test('schedlang: the examples on the page are what the C++ program prints today', { skip: !isLinux }, async () => {
  const programs = load('programs', 'PROGRAMS')
  const output = load('output', 'OUTPUT')
  assert.deepEqual(Object.keys(output), Object.keys(programs))
  for (const [name, code] of Object.entries(programs)) assert.equal((await ask(code)).text, output[name], name)
})

test('schedlang: a mistake comes back with its line', { skip: !isLinux }, async () => {
  const { status, isAnswer, text } = await ask('task a {\n  priority = 1\n}')
  assert.deepEqual([status, isAnswer], [200, true])
  assert.match(text, /^ERROR: Syntax error at line 3:1/)
})

test('schedlang: a program that is too long is refused', async () => {
  const { status, text } = await ask('#'.repeat(20_001))
  assert.equal(status, 413)
  assert.match(text, /too long/)
})
