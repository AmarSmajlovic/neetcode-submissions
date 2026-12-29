class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
    //   for(let i=0;i<nums.length;i++){
    //     for(let j=i+1;j<nums.length;j++){
    //       if(nums[i] + nums[j] === target){.    <----- Brute force
    //         return [i,j];
    //       }
    //     }
    //   }


// Hash map O(n) time and O(n) space
    const map = new Map();
    for(let i=0;i<nums.length;i++){
      const complement = target - nums[i];
      if(map.has(complement)){
        return [map.get(complement),i]
      }
      map.set(nums[i],i)
    }
       
    }
}
