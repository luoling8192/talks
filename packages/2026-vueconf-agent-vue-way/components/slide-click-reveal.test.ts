import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

function readComponent(relativePath: string): string {
  return readFileSync(fileURLToPath(new URL(relativePath, import.meta.url)), 'utf8')
}

function componentExists(relativePath: string): boolean {
  return existsSync(fileURLToPath(new URL(relativePath, import.meta.url)))
}

describe('Slidev-native click reveals', () => {
  it('keeps the organization hierarchy and cross-boundary comparison in the slide', () => {
    const slides = readComponent('../slides.md')

    expect(componentExists('./EvalHierarchy.vue')).toBe(false)
    expect(slides).toContain('data-organization-row')
    expect(slides).toContain('data-comparison')
    expect(slides).toContain('>Workspace<')
    expect(slides).toContain('>Project<')
    expect(slides).toContain('>Task<')
    expect(slides).toContain('>Case<')
    expect(slides).toContain('v-click="4"')
    expect(slides).not.toContain('<EvalHierarchy />')
    expect(slides).toContain('# 从一个 Case，组织成一套 Benchmark')
  })

  it('uses Slidev clicks and Anime.js to animate one flat run grid', () => {
    const source = readComponent('./EvalMatrix.vue')
    const slides = readComponent('../slides.md')

    expect(source).toContain('useSlideContext')
    expect(source).toContain('createLayout')
    expect(source).toContain('layout.record()')
    expect(source).toContain('layout.animate(')
    expect(source).toContain('runs.value.push')
    expect(source).toContain('v-for="run in runs"')
    expect(source.match(/v-for=/g)).toHaveLength(1)
    expect(source).toContain('data-matrix-cell')
    expect(source).toContain('animate(counter')
    expect(source).not.toContain('<Transition')
    expect(source).not.toContain('<TransitionGroup')
    expect(source).not.toContain('defineProps')
    expect(source).not.toContain('data-task-group')
    expect(source).not.toContain('data-model-panel')
    expect(source).toContain('data-matrix-grid')
    expect(source).toContain('flex flex-wrap')
    expect(source).toContain('justify-start')
    expect(source).toContain('h-11 w-11 flex-none')
    expect(source).not.toContain('my-auto')
    expect(source).not.toContain('grid-cols-8')
    expect(source).toContain("'#ea580c'")
    expect(source).toContain("'#d97706'")
    expect(source).toContain("'#ca8a04'")
    expect(source).toContain("'#65a30d'")
    expect(source).toContain("'#9a3412'")
    expect(source).toContain("'#92400e'")
    expect(source).toContain("'#854d0e'")
    expect(source).toContain("'#3f6212'")
    expect(source).toContain("const languageColors = ['#fde047', '#fda4af']")
    expect(source).not.toContain('#78aeb5')
    expect(source).not.toContain('#c69a6b')

    expect(slides).toContain('magic-move {at:1}')
    expect(slides).toContain('<EvalMatrix />')
    expect(slides).not.toContain('<EvalMatrix :clicks=')
    expect(slides).toContain('English')
    expect(slides).toContain('deepseek-v4-pro')
    expect(slides).toContain('data-matrix-legend')
    expect(slides).toContain('data-matrix-config')
    expect(slides).toContain('text-[0.65rem]!')
    expect(slides).toContain('class="mt-8 flex h-88 items-stretch gap-8"')
    expect(slides).toContain('basis-[39%]')
    expect(slides).not.toContain('data-matrix-config class="flex-1 w-full')
    expect(slides).not.toContain('[&_.slidev-code]:w-full!')
    expect(slides).toContain('bg-orange-600')
    expect(slides).toContain('bg-amber-600')
    expect(slides).toContain('bg-yellow-600')
    expect(slides).toContain('bg-lime-600')
    expect(slides).toContain('bg-[#fde047]')
    expect(slides).toContain('bg-[#fda4af]')
    expect(slides).not.toContain('bg-[#78aeb5]')
    expect(slides).not.toContain('bg-[#c69a6b]')
    expect(slides).toContain('# 配置增加一个维度，Task 就多展开一组')
  })
})
