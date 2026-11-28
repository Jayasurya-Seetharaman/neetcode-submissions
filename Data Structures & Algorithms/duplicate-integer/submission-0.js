class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const arrMap = new Map();
        let hasDup = false;
        nums.forEach((val) => {
            if(arrMap.has(val)) {
                hasDup = true;
            } else {
                arrMap.set(val, val);
            }
        });
        return hasDup;
    }
}
