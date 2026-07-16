import { spawnSync } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

const args = process.argv.slice(2)
const outputJson = args.includes('--json')
const assertBalanced = args.includes('--assert-balanced')
const baseUrl = args.find(arg => !arg.startsWith('--')) ?? 'http://localhost:3030'
const session = `slide-height-audit-${process.pid}`
const requestedPages = args.find(arg => arg.startsWith('--pages='))?.slice('--pages='.length)
const requestedScreenshotsDir = args.find(arg => arg.startsWith('--screenshots-dir='))?.slice('--screenshots-dir='.length)
const screenshotsDir = requestedScreenshotsDir ? resolve(requestedScreenshotsDir) : undefined

if (screenshotsDir) mkdirSync(screenshotsDir, { recursive: true })

const pages = requestedPages
  ? requestedPages.split(',').flatMap((part) => {
      const [start, end = start] = part.split('-').map(Number)
      return Array.from({ length: end - start + 1 }, (_, index) => start + index)
    })
  : Array.from({ length: 32 }, (_, index) => index + 1)

const bottomGapLimits = new Map([
  [6, 90],
  [8, 90],
  [9, 90],
  [10, 90],
  [12, 90],
  [14, 90],
  [16, 90],
  [18, 90],
  [19, 75],
  [20, 100],
  [22, 90],
  [24, 85],
  [26, 100],
  [28, 100],
  [30, 90],
])
const fullBleedPages = new Set([1, 31])

function runAgentBrowser(commandArgs, options = {}) {
  const result = spawnSync('agent-browser', ['--session', session, ...commandArgs], {
    encoding: 'utf8',
    timeout: 30_000,
    ...options,
  })

  if (result.status !== 0) {
    throw new Error(result.stderr || result.stdout || `agent-browser exited with ${result.status}`)
  }

  return result.stdout.trim()
}

function parseEvaluation(output) {
  return JSON.parse(JSON.parse(output))
}

function createMeasurementExpression(page) {
  return String.raw`
(async () => {
  await new Promise(resolve => setTimeout(resolve, 700))

  const alpha = (color) => {
    if (!color || color === 'transparent') return 0
    const match = color.match(/rgba?\([^/]+(?:\/|,)\s*([\d.]+)%?\s*\)$/)
    if (!match || color.startsWith('rgb(')) return 1
    const value = Number(match[1])
    return match[1].includes('%') ? value / 100 : value
  }

  const page = ${page}
  const layout = document.querySelector('.slidev-page-' + page + ' .slidev-layout')
  if (!layout) throw new Error('layout missing for slide ' + page)

  const layoutRect = layout.getBoundingClientRect()
  const candidates = [...layout.querySelectorAll('*')].filter((element) => {
    const rect = element.getBoundingClientRect()
    if (rect.width < 1 || rect.height < 1) return false

    const computed = getComputedStyle(element)
    if (computed.display === 'none' || computed.visibility === 'hidden' || Number(computed.opacity) < 0.02) return false

    const tag = element.tagName.toLowerCase()
    const directText = [...element.childNodes].some(node =>
      node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    )
    const replaced = ['img', 'svg', 'canvas', 'video', 'iframe', 'pre', 'table', 'hr'].includes(tag)
    const background = alpha(computed.backgroundColor) >= 0.02 || computed.backgroundImage !== 'none'
    const border = ['Top', 'Right', 'Bottom', 'Left'].some(side =>
      parseFloat(computed['border' + side + 'Width']) > 0
      && alpha(computed['border' + side + 'Color']) >= 0.02,
    )
    const shadow = computed.boxShadow !== 'none' || computed.textShadow !== 'none'
    return directText || replaced || background || border || shadow
  })

  const rects = candidates
    .map(element => element.getBoundingClientRect())
    .filter(rect => rect.bottom > layoutRect.top && rect.top < layoutRect.bottom)

  const overflowCount = rects.filter(rect =>
    rect.top < layoutRect.top - 2
    || rect.bottom > layoutRect.bottom + 2
    || rect.left < layoutRect.left - 2
    || rect.right > layoutRect.right + 2,
  ).length
  const scrollOverflow = Math.ceil(Math.max(0, ...rects.flatMap(rect => [
    layoutRect.top - rect.top,
    rect.bottom - layoutRect.bottom,
    layoutRect.left - rect.left,
    rect.right - layoutRect.right,
  ])))

  const top = Math.max(layoutRect.top, Math.min(...rects.map(rect => rect.top)))
  const bottom = Math.min(layoutRect.bottom, Math.max(...rects.map(rect => rect.bottom)))
  const height = Math.max(0, bottom - top)
  const logicalScale = 551.25 / layoutRect.height

  return JSON.stringify({
    page,
    route: location.hash,
    title: layout.querySelector('h1')?.textContent.trim().replace(/\s+/g, ' ') ?? '',
    topGap: Math.round((top - layoutRect.top) * logicalScale),
    bottomGap: Math.round((layoutRect.bottom - bottom) * logicalScale),
    coverage: Math.round(height / layoutRect.height * 1000) / 10,
    centerOffset: Math.round(
      ((top + bottom) / 2 - (layoutRect.top + layoutRect.bottom) / 2) * logicalScale,
    ),
    overflowCount,
    scrollOverflow,
  })
})()
`
}

try {
  runAgentBrowser(['open', `${baseUrl}/#/1`])
  const rows = []
  for (const page of pages) {
    runAgentBrowser(['open', `${baseUrl}/#/${page}`])
    runAgentBrowser(['wait', '--fn', `location.hash === '#/${page}'`])
    runAgentBrowser(['wait', '--fn', `!!document.querySelector('.slidev-page-${page} .slidev-layout')`])
    runAgentBrowser(['wait', '--fn', `!!document.querySelector('button[title="Go to next slide"]')`])

    let measurement = parseEvaluation(
      runAgentBrowser(['eval', '--stdin'], { input: createMeasurementExpression(page) }),
    )
    let nextButtonClicks = 0
    let maxOverflowCount = measurement.overflowCount
    let maxScrollOverflow = measurement.scrollOverflow

    for (let probe = 0; probe < 50; probe++) {
      const previousRoute = measurement.route
      runAgentBrowser(['click', 'button[title="Go to next slide"]'])
      const currentRoute = new URL(runAgentBrowser(['get', 'url'])).hash
      const currentPage = Number(currentRoute.match(/^#\/(\d+)/)?.[1])

      if (currentPage !== page || currentRoute === previousRoute) {
        break
      }

      nextButtonClicks++
      measurement = parseEvaluation(
        runAgentBrowser(['eval', '--stdin'], { input: createMeasurementExpression(page) }),
      )
      maxOverflowCount = Math.max(maxOverflowCount, measurement.overflowCount)
      maxScrollOverflow = Math.max(maxScrollOverflow, measurement.scrollOverflow)
    }

    const clicks = Number(new URLSearchParams(measurement.route.split('?')[1] || '').get('clicks') || 0)
    if (clicks !== nextButtonClicks) {
      throw new Error(`slide ${page}: measured click ${clicks} after ${nextButtonClicks} next-button clicks`)
    }

    if (screenshotsDir) {
      runAgentBrowser(['open', `${baseUrl}/${measurement.route}`])
      runAgentBrowser(['wait', '--fn', `location.hash === '${measurement.route}'`])
      runAgentBrowser(['wait', '700'])
      runAgentBrowser(['screenshot', resolve(screenshotsDir, `slide-${String(page).padStart(2, '0')}.png`)])
    }

    rows.push({
      ...measurement,
      clicks,
      navigation: 'next-button',
      nextButtonClicks,
      maxOverflowCount,
      maxScrollOverflow,
    })
  }

  if (outputJson) {
    console.log(JSON.stringify(rows, null, 2))
  }
  else {
    console.table(rows)
  }

  if (assertBalanced) {
    const failures = rows.filter(row => {
      const limit = bottomGapLimits.get(row.page)
      return (limit !== undefined && row.bottomGap > limit)
        || (!fullBleedPages.has(row.page) && (
          row.maxOverflowCount > 0
          || row.maxScrollOverflow > 0
        ))
    })

    if (failures.length > 0) {
      for (const row of failures) {
        const limit = bottomGapLimits.get(row.page)
        if (limit !== undefined && row.bottomGap > limit) {
          console.error(`slide ${row.page}: bottom gap ${row.bottomGap}px exceeds ${limit}px`)
        }
        if (!fullBleedPages.has(row.page) && (row.maxOverflowCount > 0 || row.maxScrollOverflow > 0)) {
          console.error(`slide ${row.page}: ${row.maxOverflowCount} visible elements overflowed; scroll overflow peaked at ${row.maxScrollOverflow}px`)
        }
      }
      process.exitCode = 1
    }
  }
}
finally {
  spawnSync('agent-browser', ['--session', session, 'close'], {
    encoding: 'utf8',
    timeout: 10_000,
  })
}
