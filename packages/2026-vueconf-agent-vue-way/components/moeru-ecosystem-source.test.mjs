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
  assert.match(source, /\.project-icon\s*{[^}]*width: 2\.35rem;[^}]*height: 2\.35rem;/s)
  assert.match(source, /\.project-icon--core\s*{[^}]*width: 4\.5rem;[^}]*height: 4\.5rem;/s)
  assert.doesNotMatch(source, /project-logo--wordmark/)
})

test('references valid non-empty logo assets', async () => {
  const logoPaths = [...source.matchAll(/^\s+logo: '(\/ecosystem\/[^']+)',$/gm)]
    .map(match => match[1])
  const publicUrl = new URL('../public/', import.meta.url)

  assert.ok(logoPaths.length > 0)

  for (const logoPath of logoPaths) {
    const asset = await readFile(new URL(`.${logoPath}`, publicUrl))

    assert.ok(asset.length > 0, `${logoPath} must not be empty`)

    if (logoPath.endsWith('.png')) {
      assert.deepEqual(
        asset.subarray(0, 8),
        Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]),
        `${logoPath} must have a PNG signature`,
      )
    }

    if (logoPath.endsWith('.svg')) {
      assert.match(asset.toString('utf8'), /<svg(?:\s|>)/, `${logoPath} must contain an SVG root`)
    }

    if (logoPath === '/ecosystem/airi-icon-dark-rounded.png') {
      assert.equal(asset.readUInt32BE(16), 512, 'AIRI PNG width must be 512')
      assert.equal(asset.readUInt32BE(20), 512, 'AIRI PNG height must be 512')
    }
  }
})
