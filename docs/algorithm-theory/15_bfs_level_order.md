# 广度优先搜索 / BFS 层序遍历 (Breadth-First Search)

## 核心思想
用**队列（先进先出）**从根开始，一层一层地处理：先把第 1 层的节点全部出队、把它们的子节点入队，再处理第 2 层……队列里"此刻装着的"永远正好是一整层。

两个固定套路：
1. **切层**：每轮循环先记下 `levelSize = queue.length`，然后只处理这么多个节点。处理完这 `levelSize` 个，就正好走完一层，新入队的自然组成下一层。
2. **带层内信息**：如果题目需要"位置 / 间距 / 宽度"，给每个入队元素多带一个**位置编号**（堆式编号：根 = 0，左 = `2*父+1`，右 = `2*父+2`）。空节点虽然不入队，但它的编号被公式隐含占用，于是"空档"也被算进长度。

## 适用场景（题目关键词）
1. "**每一层**"、"按层"、"层序" → 优先想 BFS
2. 树 / 无权图上的**最短路径**（边权相同，BFS 第一次到达即最短）
3. "同一层的左右端点 / 间距 / 宽度" → BFS + 层内位置编号
4. 需要"自上而下、从左到右"顺序输出的问题

## 模板代码

### 基础层序遍历
```typescript
function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return []
  const res: number[][] = []
  const queue: TreeNode[] = [root]

  while (queue.length > 0) {
    const levelSize = queue.length   // 锁定这一层的节点数
    const level: number[] = []
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!    // 队头出队（FIFO）
      level.push(node.val)
      if (node.left) queue.push(node.left)
      if (node.right) queue.push(node.right)
    }
    res.push(level)
  }
  return res
}
```
时间 O(n)，空间 O(最宽一层的节点数)。

### 带位置编号（求每层宽度）
```typescript
function widthOfBinaryTree(root: TreeNode | null): number {
  if (!root) return 0
  const queue: [TreeNode, number][] = [[root, 0]]  // [节点, 位置编号]
  let ans = 0

  while (queue.length > 0) {
    const levelSize = queue.length
    let first = -1
    let last = -1
    for (let i = 0; i < levelSize; i++) {
      const [node, idx] = queue.shift()!
      if (i === 0) first = idx        // 本层最左编号
      last = idx                      // 本层最右编号
      if (node.left) queue.push([node.left, 2 * idx + 1])
      if (node.right) queue.push([node.right, 2 * idx + 2])
    }
    ans = Math.max(ans, last - first + 1)  // 宽度 = 最右 - 最左 + 1
  }
  return ans
}
```

## 示例：二叉树最大宽度 (LeetCode 662)
输入 `[1,3,2,5,3,null,9]`：

```
        1(0)
       /     \
    3(1)     2(2)
    / \        \
 5(3) 3(4)     9(6)
```

第 3 层真实节点是 `5、3、9`，编号 `3、4、6`。中间的 `5` 号是空的（`2` 没有左孩子），但号被占着，所以宽度 = `6 - 3 + 1 = 4`。

## 易错点
- **切层用 `queue.length` 快照**：不要在循环里用"实时长度"当条件，否则新入队的下一层节点会被混进当前层
- **用 `shift` 不用 `pop`**：`shift` 是队列（FIFO → BFS），`pop` 是栈（LIFO → DFS），用错会打乱层序
- **取最大值别覆盖**：`ans = Math.max(ans, 本层宽度)`，直接 `ans = 本层宽度` 只会留下最后一层
- **编号溢出**：深度很大时 `2*idx+1` 会超过 JS 安全整数（`2^53`）。稳妥做法是**每层把编号减去本层第一个编号**（重新以 0 为基准），或用 `BigInt`
- 空树 `root === null` 要单独返回 0

## 关键要点
- "按层处理" = BFS + 队列 + `levelSize` 切层
- "同层两端的距离/宽度" = 给节点带**堆式位置编号**，用 `最右 - 最左 + 1`，空档自动被算进去
- 需要记录"历史最优"时，永远用 `Math.max` 累积，不要被最后一次结果覆盖
