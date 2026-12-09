import { describe, expect, it } from 'vitest'
import { findMedianSortedArrays } from './004_median_sorted_arrays'

const cases: [number[], number[], number][] = [
  // TODO: 填入 [[nums1, nums2], 期望中位数]
  [[1,3], [2], 2],
  [[1,2], [3,4], 2.5],
  [[],[1],1],
  [[-1,1,2], [2,2],2],
  [[1,2,3,4,5,6], [7], 4]
]

describe('findMedianSortedArrays', () => {
  it.each(cases)('%j 与 %j 的中位数为 %s', (nums1:number[], nums2:number[], expected:number) => {
    expect(findMedianSortedArrays(nums1, nums2)).toBe(expected)
  })
})
