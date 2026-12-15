import { describe, expect, it } from 'vitest'
import { maxSubArray, maxSubArrayDivideConquer } from './053_maximum_subarray'

const cases: [input: number[], expected: number][] = [
  [[-2, 1, -3, 4, -1, 2, 1, -5, 4], 6],
  [[1], 1],
  [[-1, -2, -3, -4], -1],
  [[2, -1, 3], 4],
]

describe('maxSubArray', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(maxSubArray(input)).toEqual(expected)
  })
})

const divideConquerCases: [input: number[], expected: number][] = cases

describe('maxSubArrayDivideConquer', () => {
  it.each(divideConquerCases)('输入 %s 返回 %s', (input, expected) => {
    expect(maxSubArrayDivideConquer(input)).toEqual(expected)
  })
})
