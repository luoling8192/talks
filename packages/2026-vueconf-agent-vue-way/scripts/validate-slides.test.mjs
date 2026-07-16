import assert from 'node:assert/strict'
import test from 'node:test'

import { validateSlides } from './validate-slides.mjs'

const ids = [
  'A1', 'A2', 'A3', 'A4',
  'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9',
  'C1', 'C2', 'C3',
  'D1', 'D2', 'D3', 'D4',
  'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9',
  'F1', 'F2', 'F3',
]

const required = [
  'Agent Context 从来不只有 Prompt',
  '把 Context 写成 Vue 组件',
  '调一个函数，检查返回值',
  '从文章中提取标题、摘要和关键词',
  '有引用，不代表引用支持这句话',
].join('\n')

function makeDeck(overrides = {}) {
  const pages = ids.map((id, index) => overrides[index] ?? `<!-- slide:${id} -->\n${index === 0 ? required : ''}`)
  return `---\ntitle: Validator fixture\n---\n${pages.map((page, index) => index === 0 ? page : `---\nlayout: center\n---\n${page}`).join('\n')}`
}

function assertPasses(source) {
  assert.deepEqual(validateSlides(source), [])
}

function assertFails(source, pattern) {
  assert.match(validateSlides(source).join('\n'), pattern)
}

test('valid 32-page skeleton passes', () => {
  assertPasses(makeDeck())
})

test('marker missing from its physical page fails', () => {
  assertFails(makeDeck({ 4: '<h1>Missing B1 marker</h1>' }), /page 5.*B1|B1.*page 5/i)
})

test('missing physical page separator fails', () => {
  const deck = makeDeck().replace('\n---\nlayout: center\n---\n<!-- slide:A2 -->', '\n<!-- slide:A2 -->')
  assertFails(deck, /physical slide count differs|exactly one slide marker/i)
})

test('wrong and duplicate markers fail their physical pages', () => {
  assertFails(makeDeck({ 1: '<!-- slide:A3 -->\n<!-- slide:A2 -->' }), /page 2.*found 2|page 2.*differs/i)
})

test('marker placed late on a page fails', () => {
  assertFails(makeDeck({ 1: '<h1>Too early</h1>\n<!-- slide:A2 -->' }), /start of page 2/i)
})

test('marker inside fenced code is ignored', () => {
  assertFails(makeDeck({ 2: '```md\n<!-- slide:A3 -->\n```' }), /page 3.*A3|A3.*page 3/i)
})

test('greater-than sign inside a quoted Vue binding does not truncate a tag', () => {
  const tag = `<div class="bg-red p-3" :data-state="score > 1 ? 'rounded-xl' : 'plain'"></div>`
  assertFails(makeDeck({ 3: `<!-- slide:A4 -->\n${tag}` }), /lacks rounded-xl/i)
})

test('conditional card branch without rounded-xl fails', () => {
  const tag = `<div :class="active ? 'bg-red p-3 rounded-xl' : 'bg-blue p-3'"></div>`
  assertFails(makeDeck({ 5: `<!-- slide:B2 -->\n${tag}` }), /lacks rounded-xl|unsafe conditional/i)
})

test('conditional card branches all containing rounded-xl pass', () => {
  const tag = `<div :class="active ? 'bg-red p-3 rounded-xl' : 'bg-blue p-3 rounded-xl'"></div>`
  assertPasses(makeDeck({ 5: `<!-- slide:B2 -->\n${tag}` }))
})

test('opaque dynamic class binding fails closed', () => {
  const tag = '<div :class="cardClasses"></div>'
  assertFails(makeDeck({ 5: `<!-- slide:B2 -->\n${tag}` }), /unsafe conditional class binding/i)
})

test('opaque entry mixed into a conditional class array fails closed', () => {
  const tag = `<div :class="['rounded-xl', cardClasses, active ? 'bg-red p-3' : 'bg-blue p-3']"></div>`
  assertFails(makeDeck({ 5: `<!-- slide:B2 -->\n${tag}` }), /unsafe conditional class binding/i)
})

test('static and unconditional array card classes pass', () => {
  const tags = [
    '<div class="bg-red p-3 rounded-xl"></div>',
    `<article :class="['border p-4', 'rounded-xl']"></article>`,
  ].join('\n')
  assertPasses(makeDeck({ 6: `<!-- slide:B3 -->\n${tags}` }))
})

test('nested Chinese text inside font-bold fails', () => {
  const tag = '<div class="font-bold"><div>English</div>中文</div>'
  assertFails(makeDeck({ 7: `<!-- slide:B4 -->\n${tag}` }), /Chinese visible copy uses font-bold/i)
})

test('non-visible border utilities do not create cards', () => {
  const tags = [
    '<div class="border-none p-3"></div>',
    '<div class="border-collapse p-4"></div>',
    '<div class="borderless min-h-[20rem]"></div>',
  ].join('\n')
  assertPasses(makeDeck({ 8: `<!-- slide:B5 -->\n${tags}` }))
})
