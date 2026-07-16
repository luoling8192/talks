import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const slides = readFileSync(
  fileURLToPath(new URL('../slides.md', import.meta.url)),
  'utf8',
)

const expectedSlideIds = [
  'A1', 'A2', 'A3', 'A4',
  'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9',
  'C1', 'C2', 'C3',
  'D1', 'D2', 'D3', 'D4',
  'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9',
  'F1', 'F2', 'F3',
]

const targetTitles = [
  'Prompt 逐渐成为 Context 的一部分',
  'Agent 的 Context 不只有 Prompt',
  '重复运行同一个任务，会得到不同的结果',
  '一个 Benchmark，只需要三步',
  'Benchmark 没有想象中复杂',
  '把运行条件和评测条件分开配置',
  '每个 Case 都有可追踪的运行结果',
]

const forbiddenCopy = [
  '稳定性可以怎样看',
  '运行条件和评分条件分别展开',
  'Agent 怎样运行',
  '结果怎样评分',
]

function maskFencedCode(source: string): string {
  let fence: { character: string, length: number } | undefined

  return source.split(/(?<=\n)/).map((line) => {
    const content = line.replace(/\r?\n$/, '')
    const opening = content.match(/^ {0,3}(`{3,}|~{3,})/)

    if (!fence && opening) {
      fence = { character: opening[1][0], length: opening[1].length }
      return line.replace(/[^\r\n]/g, ' ')
    }
    if (fence) {
      const closing = content.match(/^ {0,3}(`{3,}|~{3,})\s*$/)
      if (
        closing
        && closing[1][0] === fence.character
        && closing[1].length >= fence.length
      ) {
        fence = undefined
      }
      return line.replace(/[^\r\n]/g, ' ')
    }
    return line
  }).join('')
}

function maskHtmlComments(source: string): string {
  return source.replace(
    /<!--[\s\S]*?-->/g,
    comment => comment.replace(/[^\r\n]/g, ' '),
  )
}

function scanHtmlTokens(source: string): Array<{ type: 'tag' | 'text', value: string }> {
  const tokens: Array<{ type: 'tag' | 'text', value: string }> = []
  let cursor = 0

  while (cursor < source.length) {
    const tagStart = source.indexOf('<', cursor)
    if (tagStart < 0) {
      tokens.push({ type: 'text', value: source.slice(cursor) })
      break
    }
    if (tagStart > cursor) {
      tokens.push({ type: 'text', value: source.slice(cursor, tagStart) })
    }
    if (!/^<\/?[A-Za-z][\w.-]*/.test(source.slice(tagStart))) {
      tokens.push({ type: 'text', value: '<' })
      cursor = tagStart + 1
      continue
    }

    let quote: string | undefined
    let tagEnd = tagStart + 1
    for (; tagEnd < source.length; tagEnd += 1) {
      const character = source[tagEnd]
      if (quote) {
        if (character === quote && source[tagEnd - 1] !== '\\') quote = undefined
      }
      else if (character === '"' || character === '\'') {
        quote = character
      }
      else if (character === '>') {
        break
      }
    }
    if (tagEnd >= source.length) {
      tokens.push({ type: 'text', value: source.slice(tagStart) })
      break
    }

    tokens.push({ type: 'tag', value: source.slice(tagStart, tagEnd + 1) })
    cursor = tagEnd + 1
  }

  return tokens
}

function staticClassTokens(tag: string): Set<string> {
  const attribute = tag.match(/\sclass\s*=\s*(["'])([\s\S]*?)\1/i)
  return new Set(attribute?.[2].split(/\s+/).filter(Boolean) ?? [])
}

function hasFontBoldClass(tag: string): boolean {
  const classAttributes = [...tag.matchAll(/\s:?class\s*=\s*(["'])([\s\S]*?)\1/gi)]

  return classAttributes.some(([, , value]) =>
    /(?:^|[\s'",\[\]])font-bold(?=$|[\s'",\[\]])/.test(value),
  )
}

function chineseFontBoldCopy(source: string): string[] {
  const stack: Array<{ name: string, isBold: boolean, text: string }> = []
  const boldCopy: string[] = []
  const voidElements = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input',
    'link', 'meta', 'param', 'source', 'track', 'wbr',
  ])

  function closeElement(element: { isBold: boolean, text: string }): void {
    const text = element.text.replace(/\s+/g, ' ').trim()
    if (element.isBold && /[\u3400-\u9fff]/.test(text)) boldCopy.push(text)
  }

  for (const token of scanHtmlTokens(source)) {
    if (token.type === 'text') {
      for (const element of stack) {
        if (element.isBold) element.text += ` ${token.value}`
      }
      continue
    }

    const closing = token.value.match(/^<\/([A-Za-z][\w.-]*)/i)
    if (closing) {
      const name = closing[1].toLowerCase()
      let matchingIndex = stack.length - 1
      while (matchingIndex >= 0 && stack[matchingIndex].name !== name) matchingIndex -= 1
      if (matchingIndex < 0) continue
      for (const element of stack.splice(matchingIndex)) closeElement(element)
      continue
    }

    const opening = token.value.match(/^<([A-Za-z][\w.-]*)/i)
    if (!opening) continue
    const name = opening[1].toLowerCase()
    if (/\/\s*>$/.test(token.value) || voidElements.has(name)) continue
    stack.push({ name, isBold: hasFontBoldClass(token.value), text: '' })
  }

  for (const element of stack) closeElement(element)
  return boldCopy
}

function slideSource(id: string): string {
  const sourceWithoutCode = maskFencedCode(slides)
  const markers = [...sourceWithoutCode.matchAll(/<!--\s*slide:([\s\S]*?)-->/g)]
  const markerIndex = markers.findIndex(match => match[1].trim() === id)
  const marker = markers[markerIndex]

  expect(marker, `missing slide marker ${id}`).toBeDefined()
  const start = marker.index
  const nextMarker = markers[markerIndex + 1]
  return slides.slice(start, nextMarker?.index)
}

describe('slide language and structure contract', () => {
  it('parses exact class tokens and nested visible bold copy', () => {
    const reorderedClasses = staticClassTokens(
      '<div class="justify-center h-full flex-col flex not-h-88">',
    )
    const fixture = [
      '```html',
      '<div class="font-bold">代码中的中文</div>',
      '```',
      '<!-- <div class="font-bold">注释中的中文</div> -->',
      '<div class="not-font-bold">普通中文</div>',
      '<div class="font-bold"><div>内部中文</div>闭合后中文</div>',
    ].join('\n')
    const visibleFixture = maskHtmlComments(maskFencedCode(fixture))

    expect(reorderedClasses).toEqual(new Set([
      'justify-center', 'h-full', 'flex-col', 'flex', 'not-h-88',
    ]))
    expect(reorderedClasses.has('h-88')).toBe(false)
    expect(chineseFontBoldCopy(visibleFixture)).toEqual(['内部中文 闭合后中文'])
  })

  it('keeps all 32 slide markers in their planned order', () => {
    const sourceWithoutCode = maskFencedCode(slides)
    const actualSlideIds = [...sourceWithoutCode.matchAll(/<!--\s*slide:([\s\S]*?)-->/g)]
      .map(match => match[1].trim())

    expect(actualSlideIds).toEqual(expectedSlideIds)
  })

  it('uses the planned core titles', () => {
    const visibleSource = maskHtmlComments(maskFencedCode(slides))
    const missingTitles = targetTitles.filter(title => !visibleSource.includes(title))

    expect(missingTitles).toEqual([])
  })

  it('removes superseded wording', () => {
    const remainingCopy = forbiddenCopy.filter(copy => slides.includes(copy))

    expect(remainingCopy).toEqual([])
  })

  it('keeps slide 27 at a fixed height with a full-height explanation column', () => {
    const slide27 = maskHtmlComments(maskFencedCode(slideSource('E7')))
    const elementClasses = scanHtmlTokens(slide27)
      .filter(token => token.type === 'tag' && /^<[A-Za-z]/.test(token.value))
      .map(token => staticClassTokens(token.value))
    const hasFixedHeightGrid = elementClasses.some(classes =>
      classes.has('grid') && classes.has('h-88'),
    )
    const hasFullHeightExplanationColumn = elementClasses.some(classes =>
      classes.has('flex')
      && classes.has('h-full')
      && classes.has('flex-col')
      && classes.has('justify-center'),
    )

    expect(
      hasFixedHeightGrid,
      'slide E7 must have one element with both grid and h-88 class tokens',
    ).toBe(true)
    expect(
      hasFullHeightExplanationColumn,
      'slide E7 must have one element with flex, h-full, flex-col, and justify-center class tokens',
    ).toBe(true)
  })

  it('does not wrap Chinese copy in font-bold elements', () => {
    const visibleSource = maskHtmlComments(maskFencedCode(slides))
    const chineseBoldCopy = chineseFontBoldCopy(visibleSource)

    expect(chineseBoldCopy).toEqual([])
  })
})
