import { describe, expect, it } from 'vitest'
import { moveZeroes } from './283_move_zeroes'

const cases: [input: number[], expected: number[]][] = [
  // TODO: 从题面示例里挑 1～2 条，手算期望值后填入
  [[0], [0]],
  [[], []],
  [
    [0, 1, 0, 3, 12],
    [1, 3, 12, 0, 0],
  ],
  [
    [1, 2, 3],
    [1, 2, 3],
  ],
  [
    [0, 0, 0],
    [0, 0, 0],
  ],
]

describe('moveZeroes', () => {
  it.each(cases)('输入 %s 得到 %s', (input, expected) => {
    // 先拷贝一份再传入，因为函数会原地修改数组
    const nums = [...input]
    moveZeroes(nums)
    expect(nums).toEqual(expected)
  })
})
