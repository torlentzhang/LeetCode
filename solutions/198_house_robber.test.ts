import { describe, expect, it } from 'vitest'
import { rob } from './198_house_robber'

const cases: [input: number[], expected: number][] = [
  // TODO: 从题面示例里挑 1～2 条，手算期望值后填入
  [[1, 2, 3, 1], 4],
  [[2, 7, 9, 3, 1], 12],
  [[5], 5],
  [[], 0],
]

describe('rob', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(rob(input)).toEqual(expected)
  })
})
