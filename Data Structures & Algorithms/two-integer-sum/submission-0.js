class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     * 
     * Input: nums = [4,5,6], target = 10
     * Output: [0,2]
     * 
     */
    twoSum(nums, target) {
        const hashMap = new Map();
        const result = [];
        for(let i = 0; i < nums.length; i++) {
            hashMap.set(nums[i], i);
        }
        for(let i = 0; i < nums.length; i++) {
            const diff = target - nums[i];
            if (hashMap.has(diff)) {
                if (hashMap.get(diff) !== i) {
                    result.push(i)
                    result.push(hashMap.get(diff));
                    break;
                }
            }
        }
        return result;
    }
}
