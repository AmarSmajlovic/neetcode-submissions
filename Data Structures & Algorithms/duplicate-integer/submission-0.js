class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     * 1. Step go thought each number and find it : done
     * 2. 
     */
    hasDuplicate(nums) {
        const seen = new Set();
        for(const x of nums){
            if(seen.has(x)){
                return true;
            }
            seen.add(x);
        }
        return false;
    }
}
