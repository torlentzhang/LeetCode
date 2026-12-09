import { describe, expect, it } from 'vitest'
import { lengthOfLongestSubstring } from './003_longest_substring'

const cases: [string, number][] = [
  // TODO: 填入 [输入, 期望长度]
  ['', 0],
  ['abcab', 3],
  ['abba', 2]
]

describe('lengthOfLongestSubstring', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(lengthOfLongestSubstring(input)).toBe(expected)
  })
})
