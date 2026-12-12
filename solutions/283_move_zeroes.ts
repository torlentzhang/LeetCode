// 283. 移动零
//
// 给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，
// 同时保持非零元素的相对顺序。
//
// 注意：必须在不复制数组的情况下原地对数组进行操作。
//
// 示例 1：
//   输入: nums = [0, 1, 0, 3, 12]
//   输出: [1, 3, 12, 0, 0]
//
// 示例 2：
//   输入: nums = [0]
//   输出: [0]

/**
 * 快慢指针：稳定的原地分区
 *
 * 不变式：[0, slow) 里的元素 = 已按原顺序就位的非零元素；
 *        fast 从左往右扫描，负责发现下一个非零；slow 是「下一个非零该落脚的格子」。
 *
 * 三种等价写法，区别只在「怎么处理 slow === fast（说明还没遇到过 0）」：
 * 1. 覆盖 + 原位清零 + 守卫（本函数）：
 *    多一次比较，换来少写一次内存。删掉守卫会在 slow === fast 时把该格的非零元素清成 0。
 * 2. 交换（见下面的 moveZeroesBySwap）：
 *    交换天然容忍自己跟自己换，所以不需要守卫；代价是每次多一次赋值
 *    （解构写法还会构造临时数组，V8 一般能优化掉，实测无明显劣势）。
 * 3. 覆盖 + 第二趟补零：
 *    同样不需要守卫，但要多扫一遍，写入次数固定为 n。
 *
 */
export function moveZeroes(nums: number[]): void {
  let fast = 0
  let slow = 0
  while (fast < nums.length) {
    if (nums[fast] !== 0) {
      if (fast !== slow) {
        nums[slow] = nums[fast]
        nums[fast] = 0
      }
      slow++
    }
    fast++
  }
}

/**
 * 参考写法：快慢指针 + 交换（力扣题解区主流版本）
 *
 * 与上面 moveZeroes 的差异：交换本身能容忍 slow === fast（等于没动），
 * 所以不需要 `fast !== slow` 这层守卫判断。
 */
export function moveZeroesBySwap(nums: number[]): void {
  let fast = 0
  let slow = 0
  while (fast < nums.length) {
    if (nums[fast] !== 0) {
      ;[nums[slow], nums[fast]] = [nums[fast], nums[slow]]
      slow++
    }
    fast++
  }
}
