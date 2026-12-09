import { describe, expect, it } from 'vitest'
import { subsets } from './078_subsets'

/** 把子集列表压成顺序无关的字符串数组：子集内部排序后拼成 "1,2"，整体再排序 */
function normalize(list: number[][]): string[] {
  return list.map((sub) => [...sub].sort((a, b) => a - b).join(',')).sort()
}

const cases: [input:number[], expected:number[][]][] = [
    [[1], [[],[1]]],
    [[1,2,3], [[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]]
]

describe('subsets', () => {
  it.each(cases)('输入 %s 返回 %s', (input,expected) => {
    expect(normalize(subsets(input))).toEqual(normalize(expected))
  })
})