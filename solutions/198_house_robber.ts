// 198. 打家劫舍（House Robber）

// 你是一个专业的小偷，计划偷窃沿街的房屋。每间房内都藏有一定的现金，
// 影响你偷窃的唯一制约因素就是相邻的房屋装有相互连通的防盗系统，
// 如果两间相邻的房屋在同一晚上被小偷闯入，系统会自动报警。
// 给定一个代表每个房屋存放金额的非负整数数组 nums，
// 计算你 不触动警报装置的情况下 ，一夜之内能够偷窃到的最高金额。

// 示例：
// nums = [1,2,3,1] → 4（偷 1 号房和 3 号房：1 + 3）
// nums = [2,7,9,3,1] → 12（偷 1、3、5 号房：2 + 9 + 1）

export function rob(nums: number[]): number {
  // 在这里写你的实现
  if (nums.length === 0) {
    return 0
  }
  const results: number[] = []
  for (let i = 0; i < nums.length; i++) {
    if (i === 0) {
      results[i] = nums[i]
    } else if (i === 1) {
      results[i] = Math.max(nums[i], results[i - 1])
    } else {
      results[i] = Math.max(results[i - 1], results[i - 2] + nums[i])
    }
  }
  return results[nums.length - 1]
}
