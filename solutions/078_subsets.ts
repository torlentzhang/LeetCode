// 78. 子集（Subsets）

// 给你一个整数数组 nums，数组中的元素互不相同。
// 返回该数组所有可能的子集（幂集）。

// 解集不能包含重复的子集。你可以按任意顺序返回解集。

// 示例：
// nums = [1, 2, 3]
// 输出：[[], [1], [2], [1,2], [3], [1,3], [2,3], [1,2,3]]

// nums = [0]
// 输出：[[], [0]]

// 约束：
// 1 <= nums.length <= 10
// -10 <= nums[i] <= 10
// nums 中的所有元素互不相同

export function subsets(nums: number[]): number[][] {
  // 在这里写你的实现

  const result: number[][] = []
  function getCurSubset(i: number, box: number[]) {
    if (i === nums.length) {
      result.push([...box])
      return
    }
    box.push(nums[i])
    getCurSubset(i + 1, box)
    box.pop()
    getCurSubset(i + 1, box)
  }
  getCurSubset(0, [])
  return result
}
