# `toBe` 与 `toEqual`

## 归属：测试框架 API，不是 JavaScript 语法
`toBe` / `toEqual` 都不是 JS 或 TS 语言本身的东西，而是 `vitest`（以及 `jest`）提供的**匹配器（matcher）**，挂在 `expect()` 返回的断言对象上：

```typescript
expect(实际值).toEqual(期望值)
```

JS 语言层面只有 `===`、`Object.is()` 这类比较操作，没有“深比较”的内置函数。深比较是测试框架自己实现的，所以本文归档在 `docs/vitest/`，而不是 `docs/ts-concepts/`。

## `toBe`：比引用（`Object.is`）

```typescript
expect(1).toBe(1)                 // ✓
expect('a').toBe('a')             // ✓

const a = [1, 2]
expect(a).toBe(a)                 // ✓ 同一个对象
expect([1, 2]).toBe([1, 2])       // ✗ 两个不同的数组对象
```

内存里两个 `[1,2]` 是两次独立创建，地址不同，`toBe` 判为不等。

## `toEqual`：比内容（递归深比较）

```typescript
expect([1, 2]).toEqual([1, 2])                    // ✓
expect({ a: 1 }).toEqual({ a: 1 })                // ✓
```

`toEqual` 会逐层比较可枚举属性，忽略对象身份，只比“形状和值是否一致”。

## 选择判据

| 要断言的东西 | 用哪个 |
|---|---|
| 原始值（number / string / boolean） | `toBe` |
| 同一个对象引用（要确认“就是那一个”） | `toBe` |
| 数组、对象、嵌套结构的内容 | `toEqual` |
| `null` / `undefined` | `toBe` |

链表题里，把返回值转成数组后跟期望数组比较，必须用 `toEqual`：

```typescript
expect(listToArray(addTwoNumbers(l1, l2))).toEqual([0, 1, 1, 1])
```

用 `toBe` 会永远失败，不是因为答案错了，而是因为两边不是同一个数组。

## 一个容易踩的坑
`toEqual` 不检查原型链和类。判断“是不是某个类的实例”要用 `toBeInstanceOf`，判断“严格同一引用”要用 `toBe`。三者分工不同。
