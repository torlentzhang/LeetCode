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
