# 可选链 `?.` 与 空值合并 `??`

## 问题背景
链表题里经常要取「可能不存在的节点」的值：

```typescript
const sum = (l1?.val ?? 0) + (l2?.val ?? 0) + carry
l1 = l1?.next ?? null
```

这两行同时用了 `?.` 和 `??`，它们解决的是两个不同的问题。

## `?.` 可选链：短路访问

访问属性前先判断左边是否为空。空则**不再往下取**，整个表达式直接是 `undefined`。

```typescript
const node: ListNode | null = null
node?.val        // undefined，不会抛错
node.val         // TypeError: Cannot read properties of null
```

链式访问时短路会一直生效，后面全被跳过：

```typescript
a?.b?.c          // a 或 a.b 为空 → undefined，不会「访问到一半才崩」
```

## `??` 空值合并：只认 null / undefined

```typescript
undefined ?? 0   // 0
null ?? 0        // 0
0 ?? 5           // 0   ← 0 不算空
'' ?? 'x'        // ''  ← 空字符串不算空
false ?? true    // false
```

## `??` 和 `||` 的区别

| 左值 | `x ?? fallback` | `x || fallback` |
|---|---|---|
| `undefined` | fallback | fallback |
| `null` | fallback | fallback |
| `0` | `0` | fallback |
| `''` | `''` | fallback |
| `false` | `false` | fallback |

`||` 判断的是「假值」，`??` 判断的是「空值」。**左值可能是 `0` / `''` / `false` 时，必须用 `??`。**

## 为什么 `l1?.next ?? null` 里的 `?? null` 不能省

`l1?.next` 的类型是 `ListNode | null | undefined`——可选链引入了 `undefined`。而目标变量声明为 `ListNode | null`，多出来的 `undefined` 在 `strict` 下无法赋值。`?? null` 就是把 `undefined` 归一成 `null` 的那一步。

## 常见误用

```typescript
// ✗ 节点值为 0 时提前退出循环，[0] + [0] 直接返回 null
while (l1?.val || l2?.val || carry) { ... }

// ✓ 判空交给节点对象本身
while (l1 || l2 || carry) { ... }

// ✗ val 为 0 时被替换成 5
const digit = node?.val || 5

// ✓
const digit = node?.val ?? 5
```

## 等价写法

`l1 = l1?.next ?? null` 与 `l1 = l1 ? l1.next : null` 在 `l1` 只有「节点 / null」两种取值时行为一致。可选链的优势是不重复变量名，深层链式访问时更简洁。
