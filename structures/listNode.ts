// 链表节点类
export class ListNode {
  val: number
  next: ListNode | null
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val
    this.next = next === undefined ? null : next
  }
}

/** 数字数组转链表，空数组返回null */
export function arrayToList(values: number[]):ListNode | null {
  const head = new ListNode()
  let current = head
  for(let i = 0; i < values.length; i++) {
    current.next = new ListNode(values[i])
    current = current.next
  }
  return head.next
}

/** 链表转数组，空链表返回[] */
export function listToArray(head: ListNode | null): number[] {
  const values = []
  while(head) {
    values.push(head.val)
    head = head.next
  }
  return values
}