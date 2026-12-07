class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const obj = {};
        for(let arr of strs){
            const res = new Array(27).fill(0)

            for(let c of arr){
                const i = c.charCodeAt(0) - "a".charCodeAt(0)
                res[i]++
            }

            const k = JSON.stringify(res);

            const a = obj[k] ?? [];

            a.push(arr)

            obj[k] = a;


        }

        return Object.values(obj)

        
    }
}
