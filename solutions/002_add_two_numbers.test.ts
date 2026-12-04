import { addTwoNumbers } from "./002_add_two_numbers";
import {arrayToList, listToArray} from '../structures/listNode'

import { describe, expect, it } from 'vitest'

// 三维数组
// 链表转数组在测试中转，这里用数组构造用例比较直观
const cases:[l1:number[], l2:number[], expected:number[]][]= [
    [[1,2,3], [1,2,3],[2,4,6]],
    [[1,2,3], [2], [3,2,3]],
    [[5,4,3],[5,6,7],[0,1,1,1]],
    [[0],[0],[0]]
]

describe('add two numbers', () => {
    it.each(cases)('输入 %s 返回 %s', (input1,input2, expected) => {
        const l1 = arrayToList(input1)
        const l2 = arrayToList(input2)
        expect(listToArray(addTwoNumbers(l1,l2))).toEqual(expected)
    })
})
