import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const componentUrl = new URL('./MoeruEcosystem.vue', import.meta.url)
const source = await readFile(componentUrl, 'utf8')

test('derives project visuals without manual per-project colors', () => {
  assert.doesNotMatch(source, /^\s+color:\s*['"]/m)
  assert.doesNotMatch(source, /logoShape/)
  assert.doesNotMatch(source, /--tile-color/)
  assert.match(source, /logo: '\/ecosystem\/airi-icon-dark-rounded\.png'/)
})

test('contains the approved fourteen projects in display order', () => {
  const names = [...source.matchAll(/^\s{4}name: '([^']+)',$/gm)]
    .map(match => match[1])

  assert.deepEqual(names, [
    'Velin', 'Vieval', 'xsAI', 'AUV', 'AIRI', 'alint', 'eventa', 'gpuu',
    'hf-inspector', 'hfup', 'injeca', 'ortts', 'unspeech', 'xsai-transformers',
  ])
})

test('renders duplicated visuals through one shared contrast system', () => {
  assert.match(source, /class="project-wash project-wash--core"/)
  assert.match(source, /class="project-wash project-wash--extended"/)
  assert.match(source, /class="project-logo project-wash-image"/)
  assert.match(source, /class="project-wash-icon"/)
  assert.match(source, /\.project-tile::after\s*{/)
  assert.match(source, /inset: -60%;/)
  assert.match(source, /filter: blur\(clamp\(2\.5rem, 8cqi, 4\.5rem\)\) saturate\(0\.72\) contrast\(0\.9\);/)
  assert.match(source, /transform: scale\(1\.6\);/)
})

test('keeps foreground marks square and uses a nine-column extended grid', () => {
  assert.match(source, /grid-template-columns: repeat\(9, minmax\(0, 1fr\)\);/)
  assert.match(source, /\.project-logo\s*{[^}]*width: 4\.8rem;[^}]*height: 4\.8rem;/s)
  assert.match(source, /\.project-icon\s*{[^}]*aspect-ratio: 1;/s)
  assert.doesNotMatch(source, /project-logo--wordmark/)
})
