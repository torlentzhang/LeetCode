# 哨兵节点（Dummy Head）

## 核心思想
在链表真正头部之前，额外放一个**不参与结果的占位节点**，让「插入第一个节点」和「插入后续节点」走同一条代码路径。

- `head` 指向哨兵，**从头到尾不重新赋值**，它只是入口
- `current` 是游标，负责一路向后推进
- 结果返回 `head.next`，哨兵自己不出现在结果里

没有哨兵时，每次插入都要判断「这是不是第一个节点」，代码里会多出一个 `if (head === null)` 分支；有了哨兵，这个分支永远为假，直接删掉。

## 引用语义：为什么 `current.next = ...` 会改到哨兵
`let current = head` 复制的是**地址**，不是节点。两个变量指向同一个对象，所以：

| 写法 | 改的是什么 | `head` 是否受影响 |
|---|---|---|
| `current.next = node` | 对象内部的 `next` 字段 | 受影响（同一对象） |
| `current = current.next` | `current` 变量里存的地址 | 不受影响 |

这是哨兵模式最容易理解错的一点：`head` 指向的节点的 `next` 会被改写，但 `head` 本身始终指着哨兵。

## 适用场景
1. 从零构造一条新链表（两数相加、合并有序链表）
2. 可能改动头节点的链表操作（删除节点、删除倒数第 N 个）
3. 需要把「结果链表」和「输入链表」彻底分开的场合
4. 链表分区、奇偶重排这类需要反复在尾插的题

## 模板代码（TypeScript）

```ts
// 数组 → 链表
export function arrayToList(values: number[]): ListNode | null {
  const head = new ListNode()      // 哨兵，值为占位
  let current = head               // 游标，负责推进
  for (let i = 0; i < values.length; i++) {
    current.next = new ListNode(values[i])
    current = current.next
  }
  return head.next                 // 跳过哨兵
}

// 两数相加：哨兵 + 进位
export function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
  const head = new ListNode()
  let current = head
  let carry = 0

  while (l1 || l2 || carry) {      // carry 留在条件里，处理最高位溢出
    const sum = (l1?.val ?? 0) + (l2?.val ?? 0) + carry
    carry = Math.floor(sum / 10)
    current.next = new ListNode(sum % 10)
    current = current.next
    l1 = l1?.next ?? null
    l2 = l2?.next ?? null
  }
  return head.next
}
```

## 示例
`[5,4,3] + [5,6,7]`（即 345 + 765 = 1110）：

```
初始        head/current → [哨兵]
5+5=10      本位 0，进位 1
4+6+1=11    本位 1，进位 1
3+7+1=11    本位 1，进位 1
两条链都空，carry 仍为 1 → 再补一个节点 1
返回 head.next → [0,1,1,1]
```

## 常见错误
1. **返回 `current` 而不是 `head.next`**：游标已经停在尾部，返回它等于只返回最后一个节点
2. **忘了推进游标**：`current.next = new ...` 后不写 `current = current.next`，下一轮覆盖同一个位置，循环还可能不终止
3. **漏掉进位**：`while (l1 || l2)` 少了 `|| carry`，`[9] + [1]` 会得到 `[0]` 而不是 `[0,1]`
4. **用 `||` 代替 `??` 参与判断**：`while (l1?.val || l2?.val || carry)` 在节点值为 `0` 时会提前退出，`[0] + [0]` 直接返回 `null`
