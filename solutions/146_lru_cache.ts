// 146. LRU 缓存
//
// 请你设计并实现一个满足 LRU (最近最少使用) 缓存约束的数据结构。
//
// 实现 LRUCache 类：
// - LRUCache(int capacity) 以正整数作为容量 capacity 初始化 LRU 缓存
// - int get(int key) 如果关键字 key 存在于缓存中，则返回关键字的值，否则返回 -1
// - void put(int key, int value) 如果关键字 key 已经存在，则变更其数据值 value；
//   如果不存在，则向缓存中插入该组 key-value；
//   如果插入操作导致关键字数量超过 capacity，则应该逐出最久未使用的关键字
//
// 函数 get 和 put 必须以 O(1) 的平均时间复杂度运行。
//
// 示例：
// 输入：
// ["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"]
// [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]
// 输出：[null, null, null, 1, null, -1, null, -1, 3, 4]
//
// 提示：
// - 1 <= capacity <= 3000
// - 0 <= key <= 10^4
// - 0 <= value <= 10^5
// - 最多调用 2 * 10^5 次 get 和 put

export class LRUCache {
  #capacity: number
  #map = new Map<number, number>()
  constructor(capacity: number) {
    this.#capacity = capacity
  }

  get(key: number): number {
    if (this.#map.has(key)) {
      const value = this.#map.get(key)!
      this.#map.delete(key)
      this.#map.set(key, value)
      return value
    }
    return -1
  }

  put(key: number, value: number): void {
    if (this.#map.has(key)) {
      this.#map.delete(key)
      this.#map.set(key, value)
    } else if (this.#map.size < this.#capacity) {
      this.#map.set(key, value)
    } else {
      const deleteKey = this.#map.keys().next().value
      this.#map.delete(deleteKey!)
      this.#map.set(key, value)
    }
  }
}

// ── 练习：双向链表 + 哈希表版（不依赖 Map 的插入顺序）─────────────────────
// 规则：顺序由链表自己维护 —— 尾部一侧 = 最新，头部一侧 = 最旧；
//      哈希表只做 key → 节点 的索引，不再承担排序职责。
// 提示：先定义 Node（key / value / prev / next），再放两个哨兵 head、tail 首尾对接。

class DoublyNode {
  key: number | null
  val: number | null
  prev: DoublyNode | null
  next: DoublyNode | null

  constructor(key?: number, val?: number) {
    this.key = key ?? null
    this.val = val ?? null
    this.prev = null
    this.next = null
  }

  detach(): void {
    if (this.prev) {
      this.prev.next = this.next
    }
    if (this.next) {
      this.next.prev = this.prev
    }
  }
}

export class LRUCacheLinked {
  #capacity: number
  #map: Map<number, DoublyNode>
  #head: DoublyNode // head最新
  #tail: DoublyNode // tail最旧
  constructor(capacity: number) {
    this.#capacity = capacity
    this.#map = new Map()
    this.#head = new DoublyNode()
    this.#tail = new DoublyNode()

    this.#head.next = this.#tail
    this.#tail.prev = this.#head
  }

  /** 获取缓存值 */
  get(key: number): number {
    const node = this.#map.get(key)
    if (!node) {
      return -1
    }
    // 存在直接移动到最新
    this.moveToHead(node)
    return node.val!
  }
  /** 设置缓存 */
  put(key: number, value: number): void {
    const existingNode = this.#map.get(key)
    // 存在则更新
    if (existingNode) {
      existingNode.val = value
      this.moveToHead(existingNode)
      return
    }
    // 不存在新建
    const newNode = new DoublyNode(key, value)
    if (this.#map.size >= this.#capacity) {
      this.removeLru()
    }
    this.moveToHead(newNode)
    this.#map.set(key, newNode)
  }

  /** 删除节点 */
  removeNode(node: DoublyNode) {
    node.detach()
  }
  /** 添加节点 */
  addToHead(node: DoublyNode) {
    node.next = this.#head.next
    node.prev = this.#head
    this.#head.next!.prev = node
    this.#head.next = node
  }
  /** 移动节点到头部 */
  moveToHead(node: DoublyNode) {
    this.removeNode(node)
    this.addToHead(node)
  }
  /** 移除最旧的缓存 */
  removeLru(): void {
    const lruNode = this.#tail.prev
    if (!lruNode || this.#tail.prev === this.#head) {
      return
    }
    this.removeNode(lruNode)
    this.#map.delete(lruNode.key!)
  }
}
