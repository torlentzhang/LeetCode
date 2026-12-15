# 分治法 (Divide and Conquer) · 以「最大子数组和」为例

## 核心思想
分治是三步：**分 → 治 → 合**。

1. **分**：把区间 `[low, high]` 从 `mid` 切成左右两半。
2. **治**：左右两半各自递归求解；`low === high`（只剩 1 个元素）时直接返回 `nums[low]`，这是递归出口。
3. **合**：本层算出“必须跨过中线”的最优，再与两个子答案三者取最大。

**为什么答案只有三种位置**：任意连续子数组 `[i..j]`，要么整段在左半（`j <= mid`），要么整段在右半（`i > mid`），要么跨中线（`i <= mid < j`）。没有第四种。

**跨中线最优怎么算**：跨中线 ⇒ 一定包含 `nums[mid]` 与 `nums[mid+1]`。于是
- 从 `mid` 往左扫，记录累加过程中的最大值得 `leftBest`（以 `mid` 结尾的最大后缀和）
- 从 `mid + 1` 往右扫，记录累加过程中的最大值得 `rightBest`（从 `mid + 1` 开始的最大前缀和）
- `cross = leftBest + rightBest`

两段都贴着中线，所以拼起来必然连续。

## 适用场景（题目关键词）
1. 数组能二分，且答案可按“落在左 / 落在右 / 跨过中点”分类
2. 合并时需要“跨界信息”（这里是一条必须穿过中线的连续段）
3. 可推广到二维最大子矩阵、逆序对、最近点对等
4. 需要并行 / 多机处理超大数组时优于单趟线性算法

## 模板代码
```typescript
function maxSubArrayDivideConquer(nums: number[]): number {
  function solve(low: number, high: number): number {
    if (low === high) return nums[low]        // 递归出口：只剩一个元素
    const mid = Math.floor((low + high) / 2)

    const L = solve(low, mid)                 // 左半最优
    const R = solve(mid + 1, high)            // 右半最优

    let sum = 0
    let leftBest = -Infinity
    for (let i = mid; i >= low; i--) {        // 从 mid 往左扫
      sum += nums[i]
      leftBest = Math.max(leftBest, sum)
    }
    let rightBest = -Infinity
    sum = 0
    for (let i = mid + 1; i <= high; i++) {   // 从 mid+1 往右扫
      sum += nums[i]
      rightBest = Math.max(rightBest, sum)
    }

    return Math.max(L, R, leftBest + rightBest)  // 三者取最大
  }
  return solve(0, nums.length - 1)
}
```
时间 `O(n log n)`：每层合并扫描 `O(n)`，共 `log n` 层。
空间 `O(log n)`：递归调用栈深度。

## 与 Kadane 的取舍
| | 分治 | Kadane |
|---|---|---|
| 时间 | O(n log n) | O(n) |
| 空间 | O(log n) | O(1) |
| 优势 | 可并行、天然可返回区间信息、可推广到二维 | 更快更省，单机首选 |

## 易错点
- **`cross` 不是 `L + R`**：`L`、`R` 是两半各自的内部最优，中间可能断档。如 `[5,4,-1,7,8]`，`L=9`、`R=15`，`L+R=24`，真实答案 `23`——`-1` 被跳过了。必须重新扫描。
- **右段循环边界是 `high`，不是 `nums.length - 1`**；且必须用 `<=`，否则漏掉区间最后一个元素（`[2,-1,3]` 会返回 3 而非 4）。
- **`best` 初值用 `-Infinity`**：初值写 `0` 时全负数数组会返回 0。
- **递归参数是下标，返回值是和**：别把 `solve(nums[0], nums[n-1])` 写成传元素值，也别在出口 `return low`。
- **`mid` 必须取整**：JS 的 `/` 是浮点除法，需要 `Math.floor`。
- **递归出口只需 `low === high`**：1 个元素再切不出两个更小的非空段；不加出口会栈溢出。

## 关键要点
- 分治的落点永远是“**分类讨论 + 每类各算一遍 + 取最大**”，难点在“跨中线这一类怎么单独算”
- 递归函数只对“**自己的区间**”负责，返回一个数；上层拿到的 `L`、`R` 就是子问题的答案
- 分治不会提前收工，即使某段最优很明显也要递归到底——这是它比线性算法慢的原因
