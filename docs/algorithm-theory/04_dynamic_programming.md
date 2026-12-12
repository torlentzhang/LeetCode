# 动态规划 (Dynamic Programming)

## 核心思想
将复杂问题分解为**重叠子问题**，通过保存子问题的解来避免重复计算。

## 适用场景
1. **求最优解**（最大值、最小值、最长、最短）
2. **计数问题**（有多少种方案）
3. **存在性问题**（是否可行）

## 解题步骤
1. **定义状态**：dp[i] 表示什么含义？
2. **状态转移方程**：dp[i] 如何从之前的状态推导出来？
3. **初始化**：基础情况是什么？
4. **计算顺序**：从小到大还是从大到小？

## 基本模板
```typescript
function dp(n: number): number {
  // 1. 定义状态数组
  const dp = new Array(n + 1).fill(0);
  
  // 2. 初始化基础情况
  dp[0] = 0;
  dp[1] = 1;
  
  // 3. 状态转移
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];  // 示例：斐波那契
  }
  
  return dp[n];
}
```

## 经典题型
1. **斐波那契数列**：dp[i] = dp[i-1] + dp[i-2]
2. **爬楼梯**：dp[i] = dp[i-1] + dp[i-2]
3. **最长递增子序列**：dp[i] = max(dp[j] + 1) for j < i
4. **背包问题**：dp[i][w] = max(dp[i-1][w], dp[i-1][w-weight] + value)

## 关键要点
- **重叠子问题**：同一个子问题会被多次计算
- **最优子结构**：大问题的最优解包含小问题的最优解
- **状态压缩**：如果只依赖前几个状态，可以用变量代替数组

## 示例
```typescript
// 爬楼梯：每次可以爬 1 或 2 个台阶
// dp[i] = dp[i-1] + dp[i-2]
// dp[0]=1, dp[1]=1, dp[2]=2, dp[3]=3, dp[4]=5
```

## 空间优化
```typescript
// 如果只依赖前两个状态
let prev2 = 1;  // dp[i-2]
let prev1 = 1;  // dp[i-1]

for (let i = 2; i <= n; i++) {
  const curr = prev1 + prev2;
  prev2 = prev1;
  prev1 = curr;
}
```

---

# 网格 DP（二维路径问题）

## 适用场景
- 在 m×n 网格中从左上角走到右下角，每步**只能向右或向下**
- 求路径的**最小/最大和**，或**路径条数**

## 四步拆解
1. **定义状态**：`dp[i][j]` = 从起点 `(0,0)` 走到 `(i,j)` 的最优累计值（注意是"累计到这一格"，不是这一格自己的值）
2. **状态转移**：`dp[i][j] = min(dp[i-1][j], dp[i][j-1]) + grid[i][j]`
3. **初始化**：`dp[0][0] = grid[0][0]`；第一行只能从左来，第一列只能从上来
4. **计算顺序**：外层行、内层列，从左到右、从上到下，保证"上、左"已算好

## 模板代码
```typescript
function minPathSum(grid: number[][]): number {
  const m = grid.length
  const n = grid[0].length
  // 深拷贝：dp = grid 只是别名，会污染入参
  const dp = grid.map((row) => [...row])

  // 第一列：只能从上往下累加
  for (let i = 1; i < m; i++) {
    dp[i][0] = dp[i - 1][0] + grid[i][0]
  }
  // 第一行：只能从左往右累加
  for (let j = 1; j < n; j++) {
    dp[0][j] = dp[0][j - 1] + grid[0][j]
  }
  // 其余格子：取上方、左方中较小的累计和
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + grid[i][j]
    }
  }

  return dp[m - 1][n - 1]
}
```

## 示例（LeetCode 64 最小路径和）
```
grid = [[1,3,1],        dp = [[1,4,5],
        [1,5,1],               [2,7,6],
        [4,2,1]]               [6,8,7]]

答案 = dp[2][2] = 7
```

## 关键要点
- **贪心在这里会失败**：只看下一步谁小，会走进"后面很贵"的格子。DP 比的是"累计和的较小者"，不是"格子值的较小者"
- **答案是右下角那一格**，不要把中间 `dp` 值再累加一遍
- **边界格子没有选择**：第一行、第一列只有唯一来路，必须单独处理，否则会访问 `dp[-1]` 越界

## 常见错误清单
| 错误 | 后果 |
|---|---|
| 内层循环用 `grid.length` 当列数边界 | 非方阵时漏算最后一列 |
| 转移时忘记 `+ grid[i][j]` | 少加了本格的值 |
| 用 `result` 一路累加 `dp` 值 | 返回把不同路径混加的结果 |
| `dp = grid` 后直接修改 | 污染入参（数组是引用类型） |
| 边界循环从 `i = 0` 开始 | 访问 `dp[-1]`，得到 `NaN` |

## 空间优化
每个格子只依赖"上一行同列"和"本行前一列"，因此可以只保留一维数组：

```typescript
function minPathSum1D(grid: number[][]): number {
  const n = grid[0].length
  const dp = new Array<number>(n).fill(0)
  dp[0] = grid[0][0]
  for (let j = 1; j < n; j++) dp[j] = dp[j - 1] + grid[0][j]

  for (let i = 1; i < grid.length; i++) {
    dp[0] += grid[i][0]                 // 第一列只能从上来
    for (let j = 1; j < n; j++) {
      dp[j] = Math.min(dp[j], dp[j - 1]) + grid[i][j]
    }
  }
  return dp[n - 1]
}
```

---

# 线性 DP（相邻互斥取数 / 打家劫舍）

## 识别信号
- 在数组上逐个做「选 / 不选」决策
- 选了一个元素，它的**邻居**就受限（相邻互斥）
- 目标是求「最大 / 最小总额」

## 状态定义（最关键的一步）
`f(i)` = 只考虑 `nums[0..i]` 这一段时能得到的最高金额。

注意它是「**前 i+1 个元素整体最优**」，而不是「必须偷第 i 间」。这个区别决定了转移方程写不写得对。

## 状态转移
第 `i` 个元素只有两种命运：

| 决策 | 前面能用到哪段 | 收益 |
| --- | --- | --- |
| 选它 | 只能用到 `i-2` | `f(i-2) + nums[i]` |
| 不选它 | 前 `i` 个整体最优 | `f(i-1)` |

```
f(i) = max(f(i-1), f(i-2) + nums[i])
```

## 初始化
1. `f(0) = nums[0]`
2. `f(1) = max(nums[0], nums[1])`
3. 空数组直接返回 `0`

## 模板代码
```typescript
function rob(nums: number[]): number {
  if (nums.length === 0) return 0
  if (nums.length === 1) return nums[0]

  const f = new Array<number>(nums.length)
  f[0] = nums[0]
  f[1] = Math.max(nums[0], nums[1])

  for (let i = 2; i < nums.length; i++) {
    f[i] = Math.max(f[i - 1], f[i - 2] + nums[i])
  }
  return f[nums.length - 1]
}
```

空间优化：只依赖前两个状态，两个变量即可（`prev2 = 0, prev1 = 0` 的初始化天然覆盖空数组）：

```typescript
function rob1D(nums: number[]): number {
  let prev2 = 0 // f(i-2)
  let prev1 = 0 // f(i-1)
  for (const n of nums) {
    const curr = Math.max(prev1, prev2 + n)
    prev2 = prev1
    prev1 = curr
  }
  return prev1
}
```

## 示例（LeetCode 198，nums = [2,7,9,3,1]）

| i | nums[i] | 不选：f(i-1) | 选：f(i-2)+nums[i] | f(i) |
| --- | --- | --- | --- | --- |
| 0 | 2 | — | — | 2 |
| 1 | 7 | 2 | — | 7 |
| 2 | 9 | 7 | 2+9=11 | 11 |
| 3 | 3 | 11 | 7+3=10 | 11 |
| 4 | 1 | 11 | 11+1=12 | 12 |

## 常见错误
| 错误 | 后果 |
| --- | --- |
| 把 `f(i)` 理解成「必须偷第 i 间」 | 只写 `f(i-2)+nums[i]`，丢掉「不选」分支 |
| 第二项写成 `nums[i] + nums[i-2]` | 只加了单间金额，而不是前缀最优 |
| 用贪心「相邻两间取较大」 | `[1,3,1,3,100]` 会答 6，正确是 102 |
| 漏掉空数组 / 单元素 | `nums[0]` 越界或返回 `undefined` |

## 变体
- **213 环形打家劫舍**：首尾相邻，拆成「不含首」和「不含尾」两次线性 DP，取较大值
- **337 二叉树打家劫舍**：树形 DP，每个节点返回「偷它 / 不偷它」两个值```
