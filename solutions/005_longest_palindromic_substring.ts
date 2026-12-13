// 5. Longest Palindromic Substring
// 给你一个字符串 s，找到 s 中最长的回文子串。

export function longestPalindrome(s: string): string {
  if (s.length < 2) {
    return s
  }
  let maxLength = 1
  let start = 0
  for (let i = 0; i < s.length - 1; i++) {
    const l1 = expandAroundCenter(s, i, i)
    const l2 = expandAroundCenter(s, i, i + 1) // 对于i+1可能产生的越界问题，expand函数会返回0
    const len = Math.max(l1, l2)
    if (len > maxLength) {
      start = i - Math.floor((len - 1) / 2)
      maxLength = len
    }
  }
  return s.slice(start, maxLength + start)
}

function expandAroundCenter(s: string, left: number, right: number): number {
  while (left >= 0 && right < s.length) {
    if (s[left] === s[right]) {
      left--
      right++
    } else {
      break
    }
  }
  return right - left - 1
}
