# 双指针 (Two Pointers)

## 核心思想
使用两个指针在数组上**同向或相向移动**，避免嵌套循环，将 O(N²) 优化到 O(N)。

## 适用场景
1. **有序数组中的两数之和**
2. **移除重复元素**
3. **盛水容器问题**
4. **三数之和**

## 两种模式

### 1. 相向双指针
```typescript
// 从两端向中间移动
let left = 0;
let right = arr.length - 1;

while (left < right) {
  const sum = arr[left] + arr[right];
  if (sum === target) {
    return [left, right];
  } else if (sum < target) {
    left++;  // 需要更大的数
  } else {
    right--;  // 需要更小的数
  }
}
```

### 2. 同向双指针（快慢指针）
```typescript
// 两个指针同向移动，速度不同
let slow = 0;
let fast = 0;

while (fast < arr.length) {
  // fast 探索新元素
  // slow 指向下一个要处理的位置
  fast++;
}
```

### 3. 快慢指针：稳定的原地分区（例题：283 移动零）

**问题特征（信号）**：要求原地修改数组 + 保持某类元素的相对顺序 + 把另一类元素挤到一侧。

**核心不变式**：`[0, slow)` 区间 = 已经按原顺序就位的目标元素；`fast` 从左往右扫描，负责发现下一个目标元素。慢指针不是「记录某个值的位置」，而是「已就位区的右边界」。

**模板**：
```typescript
function moveZeroes(nums: number[]): void {
  let slow = 0
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      ;[nums[slow], nums[fast]] = [nums[fast], nums[slow]]
      slow++
    }
  }
}
```

**为什么不能用首尾双指针**：首尾交换会把「还没处理过的尾部元素」直接拽到前面，越过中间一串元素，稳定顺序被破坏。相向双指针只适合**不要求保序**的分区（如 905 按奇偶排序、75 颜色分类）。

**易错点**：
- 「覆盖到前面」和「原位清零」合并成一步时，必须加 `fast !== slow` 守卫，否则 `slow === fast` 时会把该格的非零元素清零。
- 用交换写法不需要守卫，交换天然容忍自己与自己交换。
- 空数组、全零、全非零都不需要特判，循环条件天然覆盖。

复杂度：时间 O(n)，空间 O(1)。

## 关键要点
- 数组必须是**有序的**（相向双指针）
- 指针移动的逻辑要清晰（什么条件下移动哪个指针）
- 循环条件通常是 `left < right` 或 `fast < arr.length`

## 示例
```typescript
// 有序数组的两数之和
// arr = [1, 3, 5, 7, 9], target = 10
// left=0(1), right=4(9) → sum=10 → 找到！
```
