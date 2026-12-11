// 64. 最小路径和（Minimum Path Sum）

// 给定一个包含非负整数的 m x n 网格 grid，请找出一条从左上角到右下角的路径，
// 使得路径上的数字总和为最小。
// 说明：一个机器人每次只能向下或者向右移动一步。

// 示例：
// grid = [[1,3,1],[1,5,1],[4,2,1]] → 7（路径 1→3→1→1→1）
// grid = [[1,2,3],[4,5,6]] → 12

export function minPathSum(grid: number[][]): number {
  // 在这里写你的实现
  const dp = grid.map((row) => [...row])
  for (let i = 1; i < grid.length; i++) {
    dp[i][0] = dp[i - 1][0] + grid[i][0]
  }
  for (let j = 1; j < grid[0].length; j++) {
    dp[0][j] = dp[0][j - 1] + grid[0][j]
  }
  for (let i = 1; i < grid.length; i++) {
    for (let j = 1; j < grid[0].length; j++) {
      const minNum = Math.min(dp[i - 1][j], dp[i][j - 1])
      dp[i][j] = minNum + grid[i][j]
    }
  }
  return dp[grid.length - 1][grid[0].length - 1]
}
