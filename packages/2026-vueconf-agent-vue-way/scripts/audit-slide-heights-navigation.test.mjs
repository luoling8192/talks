import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'

test('measures page 9 after advancing through every next-button click', () => {
  const screenshotsDir = mkdtempSync(join(tmpdir(), 'slide-height-audit-'))
  const result = spawnSync(process.execPath, [
    'scripts/audit-slide-heights.mjs',
    '--json',
    '--pages=9',
    `--screenshots-dir=${screenshotsDir}`,
  ], {
    cwd: new URL('..', import.meta.url),
    encoding: 'utf8',
    timeout: 120_000,
  })

  assert.equal(result.status, 0, result.stderr || result.stdout)

  const [page] = JSON.parse(result.stdout)
  assert.equal(page.page, 9)
  assert.equal(page.clicks, 2)
  assert.equal(page.nextButtonClicks, 2)
  assert.equal(page.navigation, 'next-button')
  assert.equal(page.route, '#/9?clicks=2')
  assert.equal(page.maxOverflowCount, 0)
  assert.equal(page.maxScrollOverflow, 0)
  assert.equal(existsSync(join(screenshotsDir, 'slide-09.png')), true)
  rmSync(screenshotsDir, { recursive: true, force: true })
})
