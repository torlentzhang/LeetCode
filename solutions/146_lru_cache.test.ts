import { describe, expect, it } from 'vitest'
import { LRUCache, LRUCacheLinked } from './146_lru_cache'

type Op = 'get' | 'put' | 'LRUCache'

// [操作序列, 每次操作的参数, 期望输出（put 记 null）]
const cases: [ops: Op[], args: number[][], expected: (number | null)[]][] = [
  [
    ['LRUCache', 'put', 'put', 'get', 'put', 'get', 'put', 'get', 'get', 'get'],
    [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]],
    [null, null, null, 1, null, -1, null, -1, 3, 4],
  ],
  [
    ['LRUCache', 'put', 'get', 'put', 'get', 'get', 'put', 'get'],
    [[1], [2, 2], [2], [1, 1], [2], [1], [1, 5], [1]],
    [null, null, 2, null, -1, 1, null, 5],
  ],
]

describe('LRUCache', () => {
  it.each(cases)('%s 调用序列返回 %s', (ops, args, expected) => {
    // TODO: 用 args[0][0] 作为容量 new LRUCache(...)，然后按 ops 依次调用，
    // 把每次 get 的返回值（put 记 null）收集起来与 expected 对比
    const result: (number | null)[] = [null]
    const lruCache = new LRUCache(args[0][0])

    for (let i = 0; i < ops.length; i++) {
      if (ops[i] === 'get') {
        result.push(lruCache.get(args[i][0]))
      }
      if (ops[i] === 'put') {
        lruCache.put(args[i][0], args[i][1])
        result.push(null)
      }
    }
    expect(result).toEqual(expected)
  })
})

describe('LRUCacheLinked', () => {
  it.each(cases)('%s 调用序列返回 %s', (ops, args, expected) => {
    // TODO: 用 args[0][0] 作为容量 new LRUCache(...)，然后按 ops 依次调用，
    // 把每次 get 的返回值（put 记 null）收集起来与 expected 对比
    const result: (number | null)[] = [null]
    const lruCacheLinked = new LRUCacheLinked(args[0][0])

    for (let i = 0; i < ops.length; i++) {
      if (ops[i] === 'get') {
        result.push(lruCacheLinked.get(args[i][0]))
      }
      if (ops[i] === 'put') {
        lruCacheLinked.put(args[i][0], args[i][1])
        result.push(null)
      }
    }
    expect(result).toEqual(expected)
  })
})
