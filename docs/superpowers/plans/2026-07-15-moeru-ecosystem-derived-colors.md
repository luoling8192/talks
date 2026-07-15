# MoeruEcosystem Image-Derived Colors Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace project-specific hand-picked card colors with large blurred color fields derived from each project's own square visual, remove Wonderie, and use the user-provided square AIRI artwork.

**Architecture:** Keep `MoeruEcosystem.vue` as one static Vue 3 SFC. Each tile renders its existing logo or Iconify/Twemoji class twice: once as a greatly enlarged blurred background wash and once as a crisp foreground mark in a square box. A single neutral base and gradient overlay own contrast management, so project data no longer stores color or logo-shape settings.

**Tech Stack:** Vue 3 SFC with `<script setup lang="ts">`, Slidev 52, scoped CSS, Iconify/UnoCSS icons, Node.js built-in test runner.

---

## File map

- `packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue`: project data, tile markup, accessibility text, responsive grid, and all visual-layer CSS.
- `packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png`: 512×512 AIRI foreground/background source copied from the user-provided Dark Rounded image.
- `packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs`: source-contract tests for project membership, removal of manual colors, duplicated visual layers, square marks, blur/overlay rules, and referenced asset integrity.
- `packages/2026-vueconf-agent-vue-way/moeru-ecosystem.slide.md`: minimal package-root Slidev entry that imports the component directly and serves the package's `public/` assets for compile and visual verification, independent of uncommitted edits in the main workspace's `slides.md`.
- Existing ecosystem assets tracked with the component baseline: `airi-logo.svg`, `auv-logo-light.svg`, `velin-logo.svg`, and `vieval-logo.png`. The old AIRI wordmark remains available but is no longer referenced by this component.

## Component boundary

`MoeruEcosystem.vue` remains a single focused presentation component. It owns no reactive state, props, emits, or side effects. Child components and composables would add indirection without creating a reusable behavioral boundary, so the implementation stays colocated in one SFC.

### Task 1: Import the current user-owned baseline into the isolated branch

**Files:**
- Create from main workspace: `packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue`
- Create from main workspace: `packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-logo.svg`
- Create from main workspace: `packages/2026-vueconf-agent-vue-way/public/ecosystem/auv-logo-light.svg`
- Create from main workspace: `packages/2026-vueconf-agent-vue-way/public/ecosystem/velin-logo.svg`
- Create from main workspace: `packages/2026-vueconf-agent-vue-way/public/ecosystem/vieval-logo.png`

- [ ] **Step 1: Copy only the scoped untracked inputs from the main workspace**

Run from the isolated worktree root:

```bash
mkdir -p packages/2026-vueconf-agent-vue-way/components packages/2026-vueconf-agent-vue-way/public/ecosystem
cp /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue
cp /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-logo.svg packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-logo.svg
cp /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/public/ecosystem/auv-logo-light.svg packages/2026-vueconf-agent-vue-way/public/ecosystem/auv-logo-light.svg
cp /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/public/ecosystem/velin-logo.svg packages/2026-vueconf-agent-vue-way/public/ecosystem/velin-logo.svg
cp /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/public/ecosystem/vieval-logo.png packages/2026-vueconf-agent-vue-way/public/ecosystem/vieval-logo.png
```

Expected: the five files exist in the worktree and match the main workspace byte-for-byte.

- [ ] **Step 2: Verify the imported baseline**

Run:

```bash
cmp packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue /Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue
for asset in airi-logo.svg auv-logo-light.svg velin-logo.svg vieval-logo.png; do
  cmp "packages/2026-vueconf-agent-vue-way/public/ecosystem/$asset" "/Users/neko/Git/github.com/luoling8192/talks/packages/2026-vueconf-agent-vue-way/public/ecosystem/$asset"
done
```

Expected: exit code `0` with no output.

- [ ] **Step 3: Commit the baseline without unrelated worktree files**

```bash
git add packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue packages/2026-vueconf-agent-vue-way/public/ecosystem
git commit -m "chore(slides): track Moeru ecosystem component baseline"
```

Expected: one commit containing the component and four existing assets only.

### Task 2: Implement image-derived color fields with TDD

**Files:**
- Create: `packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs`
- Create: `packages/2026-vueconf-agent-vue-way/moeru-ecosystem.slide.md`
- Create: `packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png`
- Modify: `packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue`

- [ ] **Step 1: Write the failing source-contract test**

Create `packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs` with:

```js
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
    'Velin',
    'Vieval',
    'xsAI',
    'AUV',
    'AIRI',
    'alint',
    'eventa',
    'gpuu',
    'hf-inspector',
    'hfup',
    'injeca',
    'ortts',
    'unspeech',
    'xsai-transformers',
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
```

Create `packages/2026-vueconf-agent-vue-way/moeru-ecosystem.slide.md` with:

```md
---
theme: default
canvasWidth: 1280
---

<script setup lang="ts">
import MoeruEcosystem from './components/MoeruEcosystem.vue'
</script>

<div class="h-full bg-[#080b12] px-12 py-8 text-white">
  <h1 class="mb-6 text-4xl font-bold">我们还在做这些</h1>
  <MoeruEcosystem />
</div>
```

- [ ] **Step 2: Run the test and verify RED**

Run:

```bash
node --test packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs
```

Expected: FAIL because the baseline still contains `color`, `logoShape`, `Wonderie`, `--tile-color`, and the old AIRI wordmark path.

- [ ] **Step 3: Copy the approved AIRI Dark Rounded asset**

Run:

```bash
cp '/Users/neko/Downloads/Airi (Pink - Dark - Rounded).png' packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png
sips -g pixelWidth -g pixelHeight packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png
```

Expected: `pixelWidth: 512` and `pixelHeight: 512`.

- [ ] **Step 4: Remove manual color and shape data**

Apply these exact data-model changes in `MoeruEcosystem.vue`:

```ts
interface EcosystemProjectBase {
  name: string
  capability: string
  description: string
}

interface LogoProject extends EcosystemProjectBase {
  visual: 'logo'
  logo: string
}
```

Delete every `color` property, every `logoShape` property, and the entire `Wonderie` object. Change AIRI to:

```ts
{
  name: 'AIRI',
  capability: '虚拟角色智能体平台',
  description: '💖🧸 Self hosted, you-owned Grok Companion, a container of souls of waifu, cyber livings to bring them into our worlds, wishing to achieve Neuro-sama\'s altitude. Capable of realtime voice chat, Minecraft, Factorio playing. Web / macOS / Windows supported.',
  visual: 'logo',
  logo: '/ecosystem/airi-icon-dark-rounded.png',
},
```

- [ ] **Step 5: Render each project visual as both wash and foreground**

Remove both `:style="{ '--tile-color': project.color }"` bindings. Insert this background layer immediately inside each core tile, before the atomic number:

```vue
<div class="project-wash project-wash--core" aria-hidden="true">
  <img
    v-if="project.visual === 'logo'"
    :src="project.logo"
    alt=""
    class="project-logo project-wash-image"
  >
  <span v-else class="project-wash-icon" :class="project.icon" />
</div>
```

Change the core foreground Logo to a single square class:

```vue
<img
  v-if="project.visual === 'logo'"
  :src="project.logo"
  alt=""
  class="project-logo"
>
```

Insert this background layer immediately inside each extended tile, before the atomic number:

```vue
<div class="project-wash project-wash--extended" aria-hidden="true">
  <span class="project-wash-icon" :class="project.icon" />
</div>
```

Keep the existing visible extended-project icon as the crisp foreground mark.

- [ ] **Step 6: Replace hand-picked backgrounds with the shared wash system**

Change the extended grid to nine columns:

```css
.ecosystem-grid--extended {
  grid-template-columns: repeat(9, minmax(0, 1fr));
  grid-auto-rows: 8.4rem;
}
```

Replace the tile background rule and add the overlay/wash rules:

```css
.project-tile {
  position: relative;
  min-width: 0;
  overflow: hidden;
  isolation: isolate;
  background: #111a18;
  border: 1px solid rgb(255 255 255 / 8%);
  border-radius: 0.5rem;
}

.project-tile::after {
  position: absolute;
  z-index: -1;
  content: '';
  inset: 0;
  background:
    linear-gradient(180deg, rgb(7 12 13 / 28%), rgb(7 12 13 / 78%)),
    rgb(26 48 42 / 22%);
}

.project-wash {
  position: absolute;
  z-index: -2;
  display: grid;
  opacity: 0.76;
  filter: blur(clamp(2.5rem, 8cqi, 4.5rem)) saturate(0.72) contrast(0.9);
  inset: -60%;
  place-items: center;
  transform: scale(1.6);
}

.project-wash--extended {
  filter: blur(clamp(2rem, 5cqi, 3rem)) saturate(0.72) contrast(0.9);
}

.project-wash-image,
.project-wash-icon {
  width: 65%;
  height: 65%;
}
```

Replace the old logo-shape rules with one square foreground rule. Set both Iconify dimensions explicitly so UnoCSS's generated `height: 1em` cannot make the boxes non-square:

```css
.project-logo {
  display: block;
  width: 4.8rem;
  height: 4.8rem;
  max-width: 100%;
  object-fit: contain;
}

.project-icon {
  display: block;
  width: 2.35rem;
  height: 2.35rem;
}

.project-icon--core {
  width: 4.5rem;
  height: 4.5rem;
}
```

Replace the whole-card brightness filter with a border-only hover state:

```css
.project-tile:hover {
  border-color: rgb(255 255 255 / 18%);
}
```

Remove the obsolete `prefers-reduced-motion` block because the new hover state has no transition or movement.

- [ ] **Step 7: Run the contract test and verify GREEN**

Run:

```bash
node --test packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs
```

Expected: 5 tests pass, 0 fail, including validation that every referenced logo is non-empty and has the expected file format, and that the AIRI PNG is 512×512.

- [ ] **Step 8: Verify the AIRI asset and production build**

Run:

```bash
test -s packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png
cd packages/2026-vueconf-agent-vue-way
./node_modules/.bin/slidev build moeru-ecosystem.slide.md --out dist-ecosystem-test
test -s dist-ecosystem-test/ecosystem/airi-icon-dark-rounded.png
test -s dist-ecosystem-test/ecosystem/velin-logo.svg
```

Expected: the image exists, the package-root fixture compiles `MoeruEcosystem.vue`, Slidev exits `0` with `✓ built`, and `dist-ecosystem-test/ecosystem/` contains the referenced public assets.

Start the dedicated fixture preview:

```bash
./node_modules/.bin/slidev moeru-ecosystem.slide.md --port 3030
```

In another terminal, verify representative asset response types:

```bash
curl -fsSI http://localhost:3030/ecosystem/airi-icon-dark-rounded.png | grep -i '^Content-Type: image/png'
curl -fsSI http://localhost:3030/ecosystem/velin-logo.svg | grep -i '^Content-Type: image/svg+xml'
```

Expected: both commands exit `0`; neither request returns `text/html`.

- [ ] **Step 9: Commit the behavior change**

```bash
git add packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs packages/2026-vueconf-agent-vue-way/moeru-ecosystem.slide.md packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png
git commit -m "refactor(slides): derive ecosystem colors from project visuals"
```

Expected: the commit contains the component, its contract/Slidev fixtures, and the new AIRI square image only.

### Task 3: Run final integration and visual checks

**Files:**
- Verify: `packages/2026-vueconf-agent-vue-way/components/MoeruEcosystem.vue`
- Verify: `packages/2026-vueconf-agent-vue-way/public/ecosystem/airi-icon-dark-rounded.png`

- [ ] **Step 1: Run all automated checks from the isolated worktree**

```bash
node --test packages/2026-vueconf-agent-vue-way/components/moeru-ecosystem-source.test.mjs
cd packages/2026-vueconf-agent-vue-way
./node_modules/.bin/slidev build moeru-ecosystem.slide.md --out dist-ecosystem-test
```

Expected: 5 tests pass and Slidev exits `0` with `✓ built`.

- [ ] **Step 2: Inspect the rendered ecosystem slide**

Run the dedicated fixture preview:

```bash
cd packages/2026-vueconf-agent-vue-way
./node_modules/.bin/slidev moeru-ecosystem.slide.md --port 3030
```

Open the preview at `http://localhost:3030` and verify:

1. All 14 projects appear and the atomic numbers run from `01` through `14` without gaps.
2. `Wonderie` is absent.
3. Each card background is a broad color field; the background Logo/Twemoji silhouette is no longer recognizable.
4. Foreground marks occupy square boxes, including AIRI's Dark Rounded icon.
5. AIRI, Hugging Face yellow tones, and dark SVG projects all preserve readable white text.
6. At widths above and below the existing `52rem` container query, card dimensions and copy remain inside their tiles.

If a visual check fails, change only shared wash/overlay parameters or square-box sizing, rerun Step 1, and record the adjustment in the Task 2 implementation commit before review.

- [ ] **Step 3: Confirm branch scope**

```bash
git status --short
git diff 169f2b2...HEAD --stat
git log --oneline 169f2b2..HEAD
```

Expected: no uncommitted product changes; branch commits contain only the scoped component, five ecosystem assets, the two test fixtures, and the implementation plan.
