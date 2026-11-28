class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums: number[]): number[] {
        const n = nums.length;
        let concatNums: number[] = new Array(2 * n);


        for (let i=0; i < n; i++) {
            concatNums[i] = nums[i];
            concatNums[i + n] = nums[i];
        }
        
        return concatNums;
    }
}
