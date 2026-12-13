import { describe, expect, it } from 'vitest'
import { longestPalindrome } from './005_longest_palindromic_substring'

// TODO: 填入 [输入, 期望的最长回文子串]
// 期望值请来自题面示例或手算，不要用和实现同构的算法算出来
const cases: [string, string][] = [
  ['babad', 'bab'],
  ['cbbd', 'bb'],
  ['a', 'a'],
]

describe('longestPalindrome', () => {
  it.each(cases)('输入 %s 返回 %s', (input, expected) => {
    expect(longestPalindrome(input)).toBe(expected)
  })
})
