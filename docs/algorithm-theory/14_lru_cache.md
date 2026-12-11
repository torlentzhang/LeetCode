# LRU 缓存（哈希表 + 顺序结构）

## 核心思想

LRU 有**两个互相独立的信息维度**，必须分别满足 O(1)：

| 维度 | 要回答的问题 | 靠什么 |
| --- | --- | --- |
| 映射 | `key` 对应的 `value` 是多少 | 哈希表（`Map`） |
| 顺序 | 谁是最久未使用的 | 一条按「最近使用时间」排序的链 |

只有哈希表 → 查得快，但不知道淘汰谁；只有顺序表 → 知道淘汰谁，但查找要遍历。两者都要，才是 LRU。

淘汰策略的本质是一个**栈式约定**：

- 末尾 = 最新（刚被 `get` 或 `put` 碰过）
- 最前 = 最旧（下一个被淘汰的就是它）
- 每次访问命中，就把该元素**挪到末尾**

### JavaScript 的捷径：`Map` 自带顺序

ECMAScript 规范保证 `Map` 的迭代顺序 = **插入顺序**。所以 `Map` 同时满足上面两个维度：

1. 查找：`map.get` / `map.has` → O(1)
2. 取最旧：`map.keys().next().value` → 迭代器只取一个元素就停，O(1)
3. 提升为最新：`map.delete(key)` 之后再 `map.set(key, value)` → 该 key 重新插入，落到末尾，O(1)

第 3 条是这道题最反直觉的一点：`Map` 没有 `move` 方法，但「删除 + 重新插入」等价于「挪到末尾」。

### 通用解法：哈希表 + 双向链表

其他语言（或面试要求手写结构时）没有现成的有序 Map，标准做法是自己维护 `HashMap<key, Node>` + 双向链表：

- 链表节点存 `key`、`value`、`prev`、`next`
- 哈希表存 `key → 节点引用`，从而 O(1) 从链表中间摘除节点
- 哨兵 `head` / `tail` 省掉空链表判断（见 `13_dummy_head.md`）

**为什么必须是双向链表**：命中后要把节点从中间摘下来挂到尾部，摘下这一步需要 `node.prev.next = node.next`，单链表拿不到前驱，退化成 O(n)。

**节点必须同时存 `key` 和 `value`**：淘汰时手里只有最旧节点，要同步删掉哈希表里对应的索引，必须知道它的 `key`。

**实现约定要先定死方向**：本仓库实现采用「`head` 侧 = 最新，`tail` 侧 = 最旧」（`moveToHead` 表示提升，`tail.prev` 表示最旧）。方向反着写也完全正确，但全程必须一致，混着写必然出错。

```ts
class DoublyNode {
  key: number
  val: number
  prev: DoublyNode | null = null
  next: DoublyNode | null = null

  constructor(key: number, val: number) {
    this.key = key
    this.val = val
  }

  /** 只改左右邻居，不动自己：A ⇄ this ⇄ B  →  A ⇄ B */
  detach(): void {
    if (this.prev) this.prev.next = this.next
    if (this.next) this.next.prev = this.prev
  }
}

export class LRUCacheLinked {
  #capacity: number
  #map = new Map<number, DoublyNode>()
  #head = new DoublyNode(0, 0) // 哨兵：最新一侧
  #tail = new DoublyNode(0, 0) // 哨兵：最旧一侧

  constructor(capacity: number) {
    this.#capacity = capacity
    this.#head.next = this.#tail
    this.#tail.prev = this.#head
  }

  /** 四根指针，一根都不能少：head ⇄ A  →  head ⇄ node ⇄ A */
  #addToHead(node: DoublyNode): void {
    node.next = this.#head.next
    node.prev = this.#head
    this.#head.next!.prev = node
    this.#head.next = node
  }

  #moveToHead(node: DoublyNode): void {
    node.detach()
    this.#addToHead(node)
  }

  #removeLru(): void {
    const lru = this.#tail.prev
    if (lru === this.#head) return // 空链表：head 和 tail 直接相连
    lru.detach()
    this.#map.delete(lru.key)
  }

  get(key: number): number {
    const node = this.#map.get(key)
    if (!node) return -1
    this.#moveToHead(node)
    return node.val
  }

  put(key: number, value: number): void {
    const node = this.#map.get(key)
    if (node) {
      node.val = value
      this.#moveToHead(node)
      return
    }
    if (this.#map.size >= this.#capacity) this.#removeLru()
    const newNode = new DoublyNode(key, value)
    this.#addToHead(newNode)
    this.#map.set(key, newNode)
  }
}
```

## 两种实现怎么选

| | Map 捷径版 | 哈希表 + 双向链表 |
| --- | --- | --- |
| 代码量 | 20 行左右 | 60 行左右 |
| 依赖 | `Map` 的插入顺序（ECMAScript 规范保证） | 无，语言无关 |
| 面试 | 说明思路可以，部分面试官不认 | 标准答案，必须会手写 |
| 淘汰判断 | `map.keys().next().value` | `tail.prev`（或 `head.next`） |

## 适用场景

1. LRU / LFU 缓存（浏览器缓存、数据库缓冲池、Redis maxmemory 策略）
2. 需要按「最近使用」淘汰而不是按插入时间淘汰的场景
3. 任何「值 + 顺序」双维度都要 O(1) 的设计题（设计排行榜、设计最近文件列表）
4. 判断信号：「容量有限」「满了要淘汰」「淘汰依据是最近有没有用过」

## 模板代码（TypeScript，Map 版）

```ts
export class LRUCache {
  #capacity: number
  #map = new Map<number, number>() // 插入顺序：先 = 最旧，后 = 最新

  constructor(capacity: number) {
    this.#capacity = capacity
  }

  get(key: number): number {
    if (!this.#map.has(key)) return -1
    const value = this.#map.get(key)! // 必须先取值，delete 之后就没了
    this.#map.delete(key)             // 提升：删除
    this.#map.set(key, value)         // 提升：重新插入 → 落到末尾
    return value
  }

  put(key: number, value: number): void {
    if (this.#map.has(key)) {
      this.#map.delete(key)          // 已存在：先摘掉，再按新值重插 → 同时完成更新和提升
      this.#map.set(key, value)
    } else if (this.#map.size < this.#capacity) {
      this.#map.set(key, value)      // 未满：直接放
    } else {
      const oldest = this.#map.keys().next().value // 队首 = 最久未使用
      this.#map.delete(oldest!)
      this.#map.set(key, value)
    }
  }
}
```

三种情况**互斥**，必须写成 `if / else if / else`。写成并列的三个 `if`，一次 `put` 会连续穿过多个分支。

## 示例：容量 2 的完整推演

输入 `["put","put","get","put","get","put","get","get","get"]`，参数顺着 `[1,1] [2,2] [1] [3,3] [2] [4,4] [1] [3] [4]`

| 操作 | map（左旧 → 右新） | 返回 | 说明 |
| --- | --- | --- | --- |
| `put(1,1)` | `1` | — | 未满 |
| `put(2,2)` | `1 → 2` | — | 未满 |
| `get(1)` | `2 → 1` | 1 | 命中，`1` 提升到末尾 |
| `put(3,3)` | `1 → 3` | — | 满，淘汰队首 `2` |
| `get(2)` | `1 → 3` | -1 | 已被淘汰 |
| `put(4,4)` | `3 → 4` | — | 满，淘汰队首 `1` |
| `get(1)` | `3 → 4` | -1 | 已被淘汰 |
| `get(3)` | `4 → 3` | 3 | 命中并提升 |
| `get(4)` | `3 → 4` | 4 | 命中并提升 |

## 常见错误

1. **`put` 三分支写成并列 `if`**：已存在的 key 执行完更新分支后，还会继续穿过「未满就插入」和「满了就淘汰」，导致未满时误删、每次 `put` 多删一个
2. **`get` 命中只返回、不提升**：值对了，但 LRU 顺序不更新，后续淘汰会淘汰错人
3. **先 `delete` 再取值**：`get` 里必须先 `const value = map.get(key)!` 再 `delete`，否则取到 `undefined`
4. **以为 `Map` 有容量上限**：`new Map(capacity)` 是错的，`Map` 没有容量概念，`capacity` 必须自己存、自己判断
5. **用 `map.next()` 取最旧**：`Map` 没有 `next`，正确写法是 `map.keys().next().value`
6. **判定满的条件写错**：`put` 新 key 时，应在**插入前**判断 `size >= capacity`，或插入后判断 `size > capacity` 再淘汰；用 `size > capacity` 在插入前判断会多放一个
7. **`get` 返回类型写成 `number`，未命中却返回 `undefined`**：未命中必须返回 `-1`，注意非空断言 `!` 的使用位置
