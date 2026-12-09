// 4. Median of Two Sorted Arrays
// 给定两个大小分别为 m 和 n 的正序（从小到大）数组 nums1 和 nums2。
// 请你找出并返回这两个正序数组的 中位数 。
// 算法的时间复杂度应该为 O(log (m+n)) 。

export function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  // 确保对短的进行二分查找
  if (nums1.length > nums2.length) {
    return findMedianSortedArrays(nums2, nums1)
  }
  const m = nums1.length
  const n = nums2.length
  let searchLeft = 0
  let searchRight = m
  while (searchLeft <= searchRight) {
    const nums1CutPoint = Math.floor((searchLeft + searchRight) / 2)
    const nums2CutPoint = Math.floor((m + n + 1) / 2) - nums1CutPoint

    if (nums1CutPoint < m && nums1[nums1CutPoint] < nums2[nums2CutPoint - 1]) {
      searchLeft = nums1CutPoint + 1
    } else if (nums1CutPoint > 0 && nums1[nums1CutPoint - 1] > nums2[nums2CutPoint]) {
      searchRight = nums1CutPoint - 1
    } else {
      const maxLeft = Math.max(nums1[nums1CutPoint - 1] ?? -Infinity, nums2[nums2CutPoint - 1] ?? -Infinity)
      const minRight = Math.min(nums1[nums1CutPoint] ?? Infinity, nums2[nums2CutPoint] ?? Infinity)
      return (m + n) % 2 === 0 ? (maxLeft + minRight) / 2 : maxLeft
    }
  }
  throw new Error('unreachable')
}

const nums1 = [3, 5]
const nums2 = [1, 2, 4, 6, 8] // 合并后: [1,2,3,4,5,6,8]，中位数应为 4
console.log(findMedianSortedArrays(nums1, nums2))
