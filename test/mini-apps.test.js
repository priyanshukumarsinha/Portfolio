import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { calculate, showNumber } from '../public/mini-apps/calculator.js'
import { anglesAt } from '../public/mini-apps/clock.js'
import { checkEntry, INCOME, readEntries, totals, writeEntries } from '../public/mini-apps/expenses.js'
import { guess, isLost, isWon, MAX_WRONG, newGame, shownWord, wrongLetters } from '../public/mini-apps/hangman.js'

const answer = (sum) => showNumber(calculate(sum))

test('calculator: does sums in the right order', () => {
  const sums = {
    '2 + 3 × 4': '14', '(2+3)*4': '20', '10 − 4 − 3': '3', '2^3^2': '512', '-3^2': '-9', '2^-1': '0.5', '8÷4÷2': '1',
    '0.1+0.2': '0.3', '50%': '0.5', '200 × 10%': '20', '2(3+1)': '8', '2π': '6.28318530718', '√9 + 1': '4', '√(9+16)': '5',
    'sin(30)': '0.5', 'sin 180': '0', 'cos(90)': '0', 'tan(45)': '1', 'log(1000)': '3', 'ln 1': '0', '(2+3': '5', '.5+1.': '1.5', '1e3+1': '1001',
  }
  for (const [sum, expected] of Object.entries(sums)) assert.equal(answer(sum), expected, sum)
})

test('calculator: explains what is wrong, and never runs code', () => {
  for (const [sum, message] of [['1/0', /zero/], ['tan 90', /tan/], ['2+', /finished/], ['2 3', /missing/], ['√(0-1)', /no answer/], ['2..3', /missing|symbol/],
    ['alert(1)', /finished/], ['constructor', /finished/], ['2;3', /symbol/], ['', /finished/]]) assert.throws(() => calculate(sum), message, sum)
})

test('hangman: a wrong letter costs one chance, however often it is pressed', () => {
  let game = { word: 'TEA', hint: '', guessed: [] }
  game = guess(guess(guess(game, 'X'), 'X'), 'E')
  assert.deepEqual([wrongLetters(game), shownWord(game), isWon(game)], [['X'], ['_', 'E', '_'], false])
  game = guess(guess(game, 'T'), 'A')
  assert.equal(isWon(game), true)
  assert.equal(guess(game, 'Z'), game) // over, so nothing changes
  const lost = [...'BCDFGH'].reduce(guess, { word: 'TEA', guessed: [] })
  assert.deepEqual([isLost(lost), wrongLetters(lost).length], [true, MAX_WRONG])
})

test('hangman: every word can be typed, and the next word is a new one', () => {
  for (let i = 0; i < 200; i++) {
    const { word, hint } = newGame('TEA', () => i / 200)
    assert.match(word, /^[A-Z]{4,}$/)
    assert.ok(hint && !hint.toUpperCase().includes(word), word)
  }
  const { word } = newGame('', () => 0)
  assert.notEqual(newGame(word, () => 0).word, word)
})

test('clock: hands point the right way', () => {
  const degrees = (h, m, s) => Object.values(anglesAt(new Date(2026, 0, 1, h, m, s))).map((a) => Math.round((a * 180) / Math.PI * 10) / 10)
  assert.deepEqual(degrees(3, 0, 0), [90, 0, 0])
  assert.deepEqual(degrees(18, 30, 0), [195, 180, 0])
  assert.deepEqual(degrees(0, 0, 15), [0.1, 1.5, 90])
})

test('expenses: checks entries and adds them up exactly', () => {
  const add = (change) => checkEntry({ name: 'Tea', amount: '10', category: 'Food', date: '2026-01-05', ...change })
  assert.deepEqual(['', '0', '-5', 'ten', '1.234'].map((amount) => add({ amount }).field), Array(5).fill('amount'))
  assert.equal(add({ name: ' ' }).field, 'name')
  assert.equal(add({ date: '2026-13-01' }).field, 'date')
  const entries = [add({ amount: '0.10' }), add({ amount: '0.20' }), add({ amount: '1,000', category: 'Travel' }), add({ amount: '5000.50', category: INCOME })].map(({ entry }) => entry)
  assert.deepEqual(totals(entries), { income: 500050, spent: 100030, byCategory: [['Travel', 100000], ['Food', 30]] })
  let saved = null
  const store = { getItem: () => saved, setItem: (_, value) => { saved = value } }
  writeEntries(store, entries)
  assert.deepEqual(readEntries(store), entries)
  for (saved of ['{', '{}', '[null,{"name":"x"}]']) assert.deepEqual(readEntries(store), [])
})

test('pages: every local link leads to a file', () => {
  const folder = new URL('../public/mini-apps/', import.meta.url)
  const files = readdirSync(folder)
  for (const file of files.filter((name) => name.endsWith('.html'))) {
    const page = readFileSync(new URL(file, folder), 'utf8')
    for (const [, link] of page.matchAll(/(?:href|src|from) ?=? ?"(?:\.\/)?([\w-]+\.\w+)"/g)) assert.ok(files.includes(link), `${file} -> ${link}`)
  }
})
