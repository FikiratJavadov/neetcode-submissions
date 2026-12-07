class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map();

        for(let n of nums){
            map.set(n, (map.get(n) ?? 0) + 1)
        };

        const arr = Array.from({ length: nums.length + 1 }, () => []);

        for(let [key, val] of map){
            arr[val].push(key)
        }

        let count = 0;
        let res = []
        for(let i = arr.length - 1; i >= 0; i--){
            if(count >= k) return res;

            for(let j = 0; j < arr[i].length; j++){
                res.push(arr[i][j]);
                count++
            }
        }


        return res;
    }
}
