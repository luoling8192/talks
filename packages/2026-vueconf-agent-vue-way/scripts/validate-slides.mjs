import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const expectedIds = [
  'A1', 'A2', 'A3', 'A4',
  'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'B9',
  'C1', 'C2', 'C3',
  'D1', 'D2', 'D3', 'D4',
  'E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9',
  'F1', 'F2', 'F3',
]

const forbidden = ['稳定性可以怎样看','我们可以测量这些','给能力一个可重复的测量过程','EvalScope','pass@1','pass@4','pass^4','Live Demo','Velin 可以做到！','这项工作后来出现在哪里']
const required = ['Agent Context 从来不只有 Prompt','把 Context 写成 Vue 组件','调一个函数，检查返回值','从文章中提取标题、摘要和关键词','有引用，不代表引用支持这句话']

function maskFencedCode(source) {
  let fence
  return source.split(/(?<=\n)/).map((line) => {
    const content = line.replace(/\r?\n$/, '')
    const opening = content.match(/^ {0,3}(`{3,}|~{3,})/)
    if (!fence && opening) {
      fence = { character: opening[1][0], length: opening[1].length }
      return line.replace(/[^\r\n]/g, ' ')
    }
    if (fence) {
      const closing = content.match(/^ {0,3}(`{3,}|~{3,})\s*$/)
      if (closing && closing[1][0] === fence.character && closing[1].length >= fence.length) fence = undefined
      return line.replace(/[^\r\n]/g, ' ')
    }
    return line
  }).join('')
}

function splitOutsideFences(source) {
  const masked = maskFencedCode(source)
  const chunks = []
  let start = 0
  for (const match of masked.matchAll(/^---[ \t]*\r?$/gm)) {
    chunks.push(source.slice(start, match.index))
    start = match.index + match[0].length
  }
  chunks.push(source.slice(start))
  return chunks
}

function looksLikeFrontmatter(chunk) {
  const firstLine = chunk.split(/\r?\n/).find(line => line.trim().length > 0)
  return Boolean(firstLine && /^[A-Za-z][\w-]*\s*:/.test(firstLine.trim()))
}

function physicalPages(source) {
  const chunks = splitOutsideFences(source)
  const pages = []
  let index = 0
  if (chunks[0].trim() === '' && chunks.length > 2 && looksLikeFrontmatter(chunks[1])) {
    pages.push(chunks[2])
    index = 3
  } else {
    pages.push(chunks[0])
    index = 1
  }
  while (index < chunks.length) {
    if (looksLikeFrontmatter(chunks[index]) && index + 1 < chunks.length) {
      pages.push(chunks[index + 1])
      index += 2
    } else {
      pages.push(chunks[index])
      index += 1
    }
  }
  return pages
}

function scanHtmlTokens(source) {
  const tokens = []
  let cursor = 0
  while (cursor < source.length) {
    const start = source.indexOf('<', cursor)
    if (start < 0) {
      tokens.push({ type: 'text', value: source.slice(cursor) })
      break
    }
    if (start > cursor) tokens.push({ type: 'text', value: source.slice(cursor, start) })
    if (source.startsWith('<!--', start)) {
      const commentEnd = source.indexOf('-->', start + 4)
      if (commentEnd < 0) {
        tokens.push({ type: 'text', value: source.slice(start) })
        break
      }
      tokens.push({ type: 'comment', value: source.slice(start, commentEnd + 3) })
      cursor = commentEnd + 3
      continue
    }
    if (!/^<\/?[A-Za-z][\w-]*/.test(source.slice(start))) {
      tokens.push({ type: 'text', value: '<' })
      cursor = start + 1
      continue
    }
    let quote
    let end = start + 1
    for (; end < source.length; end += 1) {
      const character = source[end]
      if (quote) {
        if (character === quote && source[end - 1] !== '\\') quote = undefined
      } else if (character === '"' || character === "'") {
        quote = character
      } else if (character === '>') {
        break
      }
    }
    if (end >= source.length) {
      tokens.push({ type: 'text', value: source.slice(start) })
      break
    }
    tokens.push({ type: 'tag', value: source.slice(start, end + 1) })
    cursor = end + 1
  }
  return tokens
}

function classTokens(value) {
  return value.split(/[\s'",\[\]]+/).filter(Boolean)
}

function classAttributes(tag) {
  return [...tag.matchAll(/\s(:?class)\s*=\s*(["'])([\s\S]*?)\2/gi)].map(match => ({
    bound: match[1].startsWith(':'),
    value: match[3],
  }))
}

function splitTopLevelExpressions(value) {
  const trimmed = value.trim()
  const isArray = trimmed.startsWith('[') && trimmed.endsWith(']')
  const expression = isArray ? trimmed.slice(1, -1) : trimmed
  const entries = []
  let start = 0
  let quote
  let depth = 0
  for (let index = 0; index < expression.length; index += 1) {
    const character = expression[index]
    if (quote) {
      if (character === quote && expression[index - 1] !== '\\') quote = undefined
      continue
    }
    if (character === '"' || character === "'") quote = character
    else if ('([{'.includes(character)) depth += 1
    else if (')]}'.includes(character)) depth -= 1
    else if (character === ',' && depth === 0) {
      entries.push(expression.slice(start, index).trim())
      start = index + 1
    }
  }
  entries.push(expression.slice(start).trim())
  return entries.filter(Boolean)
}

function boundClassOptions(value) {
  const unconditional = []
  const branches = []
  for (const expression of splitTopLevelExpressions(value)) {
    const stringLiteral = expression.match(/^(['"])([\s\S]*)\1$/)
    if (stringLiteral) {
      unconditional.push(...classTokens(stringLiteral[2]))
      continue
    }
    const ternary = expression.match(/^([\s\S]*?)\?\s*(['"])([\s\S]*?)\2\s*:\s*(['"])([\s\S]*?)\4$/)
    if (!ternary || !ternary[1].trim() || ternary[1].includes('?')) return { unsafe: true, unconditional: [], branches: [] }
    branches.push([classTokens(ternary[3]), classTokens(ternary[5])])
  }
  return { unsafe: false, unconditional, branches }
}

function tagClassOptions(tag) {
  const base = []
  const conditionalBranches = []
  for (const attribute of classAttributes(tag)) {
    if (!attribute.bound) {
      base.push(...classTokens(attribute.value))
      continue
    }
    const parsed = boundClassOptions(attribute.value)
    if (parsed.unsafe) return { unsafe: true, options: [] }
    base.push(...parsed.unconditional)
    conditionalBranches.push(...parsed.branches)
  }
  let options = [base]
  for (const branches of conditionalBranches) {
    options = options.flatMap(option => branches.map(branch => [...option, ...branch]))
    if (options.length > 64) return { unsafe: true, options: [] }
  }
  return { unsafe: false, options }
}

function utilityName(token) {
  return token.split(':').at(-1)
}

function isVisibleSurface(token) {
  const utility = utilityName(token)
  if (utility.startsWith('bg-')) return true
  if (['border-none', 'border-collapse', 'borderless'].includes(utility)) return false
  return utility === 'border' || utility.startsWith('border-')
}

function isCardSize(token) {
  const utility = utilityName(token)
  return /^(?:p-[3456]|px-[3456]|py-[3456])$/.test(utility) || utility.startsWith('min-h-')
}

function hasRoundedXl(token) {
  return utilityName(token) === 'rounded-xl'
}

export function validateSlides(source) {
  const failures = []
  const pages = physicalPages(source)
  if (pages.length !== expectedIds.length) failures.push(`physical slide count differs: expected ${expectedIds.length}, actual ${pages.length}`)
  for (let index = 0; index < Math.max(pages.length, expectedIds.length); index += 1) {
    const page = pages[index]
    const expectedId = expectedIds[index]
    if (page === undefined || expectedId === undefined) continue
    const markerSource = maskFencedCode(page)
    const markers = [...markerSource.matchAll(/<!--\s*slide:([\s\S]*?)-->/g)]
    if (markers.length !== 1) {
      failures.push(`page ${index + 1} must contain exactly one slide marker for ${expectedId}; found ${markers.length}`)
      continue
    }
    const actualId = markers[0][1].trim()
    if (actualId !== expectedId) failures.push(`page ${index + 1} slide marker differs: expected ${expectedId}, actual ${actualId}`)
    if (page.slice(0, markers[0].index).trim() !== '') failures.push(`slide marker ${actualId} must be at the start of page ${index + 1}`)
  }

  for (const phrase of forbidden) if (source.includes(phrase)) failures.push(`forbidden visible or note text remains: ${phrase}`)
  for (const phrase of required) if (!source.includes(phrase)) failures.push(`required copy is missing: ${phrase}`)

  const visibleSource = maskFencedCode(source)
  const htmlTokens = scanHtmlTokens(visibleSource)
  for (const token of htmlTokens) {
    if (token.type !== 'tag' || !/^<(?:article|div)\b/i.test(token.value)) continue
    const classes = tagClassOptions(token.value)
    if (classes.unsafe) {
      failures.push(`unsafe conditional class binding cannot be validated: ${token.value.slice(0, 140)}`)
      continue
    }
    for (const option of classes.options) {
      if (option.some(isVisibleSurface) && option.some(isCardSize) && !option.some(hasRoundedXl)) {
        failures.push(`information card lacks rounded-xl: ${token.value.slice(0, 140)}`)
        break
      }
    }
  }

  const elementStack = []
  const voidElements = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'])
  function inspectClosedElement(element) {
    if (element.isBold && /[\u3400-\u9fff]/.test(element.visibleText)) failures.push(`Chinese visible copy uses font-bold: ${element.visibleText.trim().slice(0, 120)}`)
  }
  for (const token of htmlTokens) {
    if (token.type === 'text') {
      for (const element of elementStack) if (element.isBold) element.visibleText += ` ${token.value}`
      continue
    }
    if (token.type !== 'tag') continue
    const closing = token.value.match(/^<\/([a-z][\w-]*)/i)
    if (closing) {
      let index = elementStack.length - 1
      while (index >= 0 && elementStack[index].name !== closing[1].toLowerCase()) index -= 1
      if (index < 0) continue
      for (const element of elementStack.splice(index)) inspectClosedElement(element)
      continue
    }
    const opening = token.value.match(/^<([a-z][\w-]*)/i)
    if (!opening) continue
    const name = opening[1].toLowerCase()
    const classes = tagClassOptions(token.value)
    const isBold = !classes.unsafe && classes.options.some(option => option.includes('font-bold'))
    if (/\/\s*>$/.test(token.value) || voidElements.has(name)) continue
    elementStack.push({ name, isBold, visibleText: '' })
  }
  for (const element of elementStack) inspectClosedElement(element)
  return failures
}

const here = dirname(fileURLToPath(import.meta.url))
const isCli = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isCli) {
  const source = readFileSync(resolve(here, '../slides.md'), 'utf8')
  const failures = validateSlides(source)
  if (failures.length > 0) {
    console.error(failures.map(failure => `- ${failure}`).join('\n'))
    process.exit(1)
  }
  console.log(`validated ${expectedIds.length} slides`)
}
