// 662. 二叉树最大宽度（Maximum Width of Binary Tree）

// 给你一棵二叉树的根节点 root ，返回树的 最大宽度 。
// 树的 最大宽度 是所有层中最大的 宽度 。
// 每一层的 宽度 被定义为该层最左和最右的非空节点（即，两个端点）之间的长度。
// 将这个二叉树视作与满二叉树结构相同，两端点间会出现一些延伸到这一层的 null 节点，
// 这些 null 节点也计入长度。
// 题目数据保证答案将会在 32 位带符号整数范围内。

// 示例：
// root = [1,3,2,5,3,null,9] → 4
// root = [1,3,2,5,null,null,9,6,null,7] → 7
// root = [1,3,2,5] → 2

import { TreeNode } from '../structures/treeNode'

export function widthOfBinaryTree(root: TreeNode | null): number {
  if (!root) {
    return 0
  }
  const queue: [TreeNode, number][] = [[root, 0]]
  let maxWith = 0
  while (queue.length !== 0) {
    const levelSize = queue.length
    let first = -1
    let last = -1
    for (let i = 0; i < levelSize; i++) {
      const [node, index] = queue.shift()!
      if (i === 0) {
        first = index
      }
      last = index
      if (node.left) {
        queue.push([node.left, 2 * index + 1])
      }
      if (node.right) {
        queue.push([node.right, 2 * index + 2])
      }
    }
    maxWith = Math.max(last - first + 1, maxWith)
  }
  return maxWith
}
