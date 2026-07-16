import { describe, expect, it } from 'vitest'

import {
  SAMPLE_STAGES,
  createFlowSamples,
  noiseAt,
  stageForClick,
} from './agent-sampling-noise'

describe('sampling stages', () => {
  it('defines the four requested sample counts and reveal stages', () => {
    expect(SAMPLE_STAGES).toEqual([
      { count: 2, caption: '两次运行，只能看到两个结果', reveal: 0.08 },
      { count: 10, caption: '结果开始分散', reveal: 0.22 },
      { count: 50, caption: '局部轮廓开始出现', reveal: 0.52 },
      { count: 200, caption: '稳定区域和临界带变得清晰', reveal: 1 },
    ])
  })

  it('floors and clamps click counts to the available stages', () => {
    expect(stageForClick(-10).count).toBe(2)
    expect(stageForClick(0.99).count).toBe(2)
    expect(stageForClick(1.99).count).toBe(10)
    expect(stageForClick(2.99).count).toBe(50)
    expect(stageForClick(3).count).toBe(200)
    expect(stageForClick(100).count).toBe(200)
  })
})

describe('flow samples', () => {
  it('generates the same 200 bounded samples for the same seed', () => {
    const first = createFlowSamples('sampling-seed', 200)
    const second = createFlowSamples('sampling-seed', 200)

    expect(first).toEqual(second)
    expect(first).toHaveLength(200)

    for (const sample of first) {
      expect(sample.x).toBeGreaterThanOrEqual(0)
      expect(sample.x).toBeLessThanOrEqual(1)
      expect(sample.y).toBeGreaterThanOrEqual(0)
      expect(sample.y).toBeLessThanOrEqual(1)
      expect(sample.length).toBeGreaterThanOrEqual(0.025)
      expect(sample.length).toBeLessThanOrEqual(0.075)
      expect(sample.outcome).toBe(
        noiseAt(sample.x * 3.1, sample.y * 3.1) >= 0 ? 'pass' : 'fail',
      )
    }
  })

  it('produces both pass and fail outcomes for a fixed seed', () => {
    const outcomes = new Set(createFlowSamples('mixed-outcomes', 200).map(sample => sample.outcome))

    expect(outcomes).toEqual(new Set(['pass', 'fail']))
  })
})

describe('noiseAt', () => {
  it('returns the same value for repeated coordinates', () => {
    const coordinates = [0.371, 0.829] as const

    expect(noiseAt(...coordinates)).toBe(noiseAt(...coordinates))
  })

  it('returns finite values within the expected range', () => {
    for (let x = -2; x <= 2; x += 0.125) {
      for (let y = -2; y <= 2; y += 0.125) {
        const value = noiseAt(x, y)

        expect(Number.isFinite(value)).toBe(true)
        expect(value).toBeGreaterThanOrEqual(-1.5)
        expect(value).toBeLessThanOrEqual(1.5)
      }
    }
  })
})
