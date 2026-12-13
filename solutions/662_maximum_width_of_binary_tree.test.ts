import { describe, expect, it } from 'vitest'
import { arrayToTree } from '../structures/treeNode'
import { widthOfBinaryTree } from './662_maximum_width_of_binary_tree'

const cases: [input: (number | null)[], expected: number][] = [
  [[1, 3, 2, 5, 3, null, 9], 4],
  [[1, 2, 3, 4, 5, 6, 7, 8, null, null, null, null, null, null, 9], 8],
  [[1, 3, 2, 5, null, null, 9, 6, null, 7], 7],
  [[1, 2, 3, 4, null, null], 2],
]

describe('widthOfBinaryTree', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(widthOfBinaryTree(arrayToTree(input))).toEqual(expected)
  })
})
