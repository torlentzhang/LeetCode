# 二分查找 (Binary Search)

## 核心思想
每次将搜索范围**减半**，从而在 O(log N) 时间内找到目标值。

## 适用条件
- **有序数组**（或具有单调性的问题）
- 需要快速查找某个值或某个边界

## 时间复杂度
- **O(log N)** - 每次排除一半的搜索空间

## 基本模板
```typescript
function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    
    if (arr[mid] === target) {
      return mid;  // 找到目标
    } else if (arr[mid] < target) {
      left = mid + 1;  // 目标在右半部分
    } else {
      right = mid - 1;  // 目标在左半部分
    }
  }
  
  return -1;  // 未找到
}
```

## 变体
1. **查找第一个等于目标的位置**
2. **查找最后一个等于目标的位置**
3. **查找第一个大于等于目标的位置**
4. **在旋转排序数组中查找**

## 关键要点
- `mid` 的计算要避免溢出：`Math.floor(left + (right - left) / 2)`
- 循环条件是 `left <= right`（包含等号）
- 每次更新 `left = mid + 1` 或 `right = mid - 1`，确保搜索范围缩小

## 示例
```typescript
// 在 [1, 3, 5, 7, 9] 中查找 5
// 第1轮：left=0, right=4, mid=2, arr[2]=5 → 找到！
```

## 变体：二分切割（Partition Binary Search）

不是找某个值，而是找**一刀切在哪里**。典型题：LeetCode 4「寻找两个正序数组的中位数」。

### 核心思想
把有序序列按某个位置切成「左半」「右半」，让左半整体 ≤ 右半整体。切点本身是未知量，用二分去猜它，每轮靠常数次跨界比较判断猜大了还是猜小了。

### 适用场景
- 求第 k 小 / 中位数，且数据分散在多个有序序列里
- 需要 O(log) 而无法直接合并两个序列
- 问题能写成「存在某个切点，使左右两半满足某条单调关系」

### 关键三条
1. 先定「左半容量」`leftSize`，再令另一刀的位置由它推出（如 `j = leftSize - i`），这样只二分一个变量
2. 判定只需看**跨界**元素：左半的最大值 ≤ 右半的最小值；组内有序天然满足
3. 切点范围是 `0 .. m`（可以切在最前或最后），因此先交换让被二分的数组更短，防止另一刀下标为负

### 模板（以 LeetCode 4 为例）
```typescript
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1) // 保证 m <= n
  const m = nums1.length
  const n = nums2.length
  const leftSize = Math.floor((m + n + 1) / 2) // 奇数时左半多放一个
  let left = 0
  let right = m
  while (left <= right) {
    const i = Math.floor((left + right) / 2)
    const j = leftSize - i
    if (i < m && nums1[i] < nums2[j - 1]) {
      left = i + 1 // 切少了，往右放
    } else if (i > 0 && nums1[i - 1] > nums2[j]) {
      right = i - 1 // 切多了，往左收
    } else {
      const maxLeft = Math.max(nums1[i - 1] ?? -Infinity, nums2[j - 1] ?? -Infinity)
      const minRight = Math.min(nums1[i] ?? Infinity, nums2[j] ?? Infinity)
      return (m + n) % 2 === 0 ? (maxLeft + minRight) / 2 : maxLeft
    }
  }
  throw new Error('Unreachable')
}
```

### 易错点
- 空半边用 `?? ±Infinity` 当哨兵，让 `Math.max` / `Math.min` 自动忽略它，不用写特判
- 越界比较（`undefined` 和数字比）永远返回 `false`，会让分支悄悄走错，所以判断前必须先挡 `i < m` / `i > 0`
- 循环用闭区间 `[0, m]`，右端不是 `m - 1`，因为切点可以落在数组末尾之后
- 复杂度是 `O(log min(m, n))`，log 的底数是较短数组的长度
- `while` 条件必须写 `left <= right`。切点范围是闭区间 `[0, m]`，若写成 `left < right`，`left == right` 时最后一个候选切点还没验证就退出循环，直接掉进 `throw`
- 切点不是「元素下标」，而是「前 `i` 个元素划给左半边」的分界；它取 `m` 完全合法（全部划给左半边），只有 `m + 1` 才越界。这也是它比普通二分多一个候选位置的原因
