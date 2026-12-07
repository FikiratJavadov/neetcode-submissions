class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
       const obj = {} 

        for(let i = 0; i < nums.length; i++){
            if(Object.keys(obj).length === 0) {
                obj[nums[i]] = i;
                continue;
            }

            const diff = target - nums[i];

            if(obj[diff] !== undefined){
                return [obj[diff], i]
            }

            obj[nums[i]] = i;
        }

        return []

    }
}
