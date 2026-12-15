import { describe, expect, it } from 'vitest'
import { convert } from './006_zigzag_conversion'

// TODO: 填入 [s, numRows, 期望输出]
// 期望值请来自题面示例或手算，不要用和实现同构的算法算出来
const cases: [string, number, string][] = [
  ['PAYPALISHIRING', 3, 'PAHNAPLSIIGYIR'],
  ['PAYPALISHIRING', 4, 'PINALSIGYAHRPI'],
  ['A', 1, 'A'],
  ['', 1, ''],
  ['ABC', 1, 'ABC'],
]

describe('convert', () => {
  it.each(cases)('输入 %s numRows=%i 返回 %s', (s, numRows, expected) => {
    expect(convert(s, numRows)).toBe(expected)
  })
})
