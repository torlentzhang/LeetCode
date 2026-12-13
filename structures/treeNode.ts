// 二叉树节点类
export class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val
    this.left = left === undefined ? null : left
    this.right = right === undefined ? null : right
  }
}

/** 层序数组转二叉树（null 表示空节点），空数组返回 null */
export function arrayToTree(values: (number | null)[]): TreeNode | null {
  const first = values[0]
  if (first === undefined || first === null) {
    return null
  }
  const root = new TreeNode(first)
  const queue: TreeNode[] = [root]
  let i = 1
  while (i < values.length && queue.length > 0) {
    const node = queue.shift()!
    const leftVal = values[i++]
    if (leftVal !== undefined && leftVal !== null) {
      node.left = new TreeNode(leftVal)
      queue.push(node.left)
    }
    const rightVal = values[i++]
    if (rightVal !== undefined && rightVal !== null) {
      node.right = new TreeNode(rightVal)
      queue.push(node.right)
    }
  }
  return root
}
