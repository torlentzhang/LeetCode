// 53. 最大子数组和

// 给你一个整数数组 nums，请找出一个具有最大和的连续子数组（子数组最少包含一个元素），返回其最大和。
// 子数组是数组中的一个连续部分。

// 示例 1：
// 输入：nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
// 输出：6
// 解释：连续子数组 [4, -1, 2, 1] 的和最大，为 6。

// 示例 2：
// 输入：nums = [1]
// 输出：1

// 示例 3：
// 输入：nums = [5, 4, -1, 7, 8]
// 输出：23
// 解释：连续子数组 [5, 4, -1, 7, 8] 的和最大，为 23。

// 提示：
// 1 <= nums.length <= 10^5
// -10^4 <= nums[i] <= 10^4

// 进阶：如果你已经实现复杂度为 O(n) 的解法，尝试使用更为精妙的分治法求解。

export function maxSubArray(nums: number[]): number {
  // 在这里写你的实现
  let maxSum = nums[0]
  let cur = nums[0]
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(cur + nums[i], nums[i])
    maxSum = Math.max(maxSum, cur)
  }
  return maxSum
}

// 进阶：用分治法实现，不用 Kadane，时间复杂度 O(n log n)
export function maxSubArrayDivideConquer(nums: number[]): number {
  function solve(low: number, high: number): number {
    if (low === high) {
      return nums[low]
    }
    const mid = Math.floor((low + high) / 2)
    const L = solve(low, mid)
    const R = solve(mid + 1, high)
    let leftSum = 0
    let leftBest = -Infinity
    for (let i = mid; i >= low; i--) {
      leftSum += nums[i]
      leftBest = Math.max(leftBest, leftSum)
    }
    let rightSum = 0
    let rightBest = -Infinity
    for (let i = mid + 1; i <= high; i++) {
      rightSum += nums[i]
      rightBest = Math.max(rightBest, rightSum)
    }

    return Math.max(L, R, leftBest + rightBest)
  }
  const result = solve(0, nums.length - 1)
  return result
}
