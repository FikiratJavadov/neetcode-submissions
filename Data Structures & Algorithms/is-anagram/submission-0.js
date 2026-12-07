class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const obj = {};

        for(let c of s){
            obj[c] = (obj[c] ?? 0) + 1
        }

        for(let c of t){
            if(obj[c] - 1 === 0){
                delete obj[c]
                continue
            }

            obj[c]--
        }


        return Object.keys(obj).length === 0
    }
}
