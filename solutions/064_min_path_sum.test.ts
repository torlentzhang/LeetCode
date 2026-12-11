import { describe, expect, it } from 'vitest'
import { minPathSum } from './064_min_path_sum'

const cases: [input: number[][], expected: number][] = [
  [
    [
      [1, 3, 1],
      [1, 5, 1],
      [4, 2, 1],
    ],
    7,
  ],
  [
    [
      [1, 2, 3],
      [4, 5, 6],
    ],
    12,
  ],
  [[[1], [1]], 2],
  [[[1, 2, 3]], 6],
]

describe('minPathSum', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(minPathSum(input)).toEqual(expected)
  })
})
