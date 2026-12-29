class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
    // if (s.length !== t.length) return false;
    //    return s.split("").sort().join("") === t.split("").sort().join("")
    // }



    const sChar = {};

   if(s.length !== t.length){
    return false;
   }

    for(let i=0;i<s.length;i++){
        if(Object.hasOwn(sChar,s[i])){
            sChar[s[i]]++;
        }else{
         sChar[s[i]] = 1;
        }
    }
       for(let i=0;i<t.length;i++){
        if(Object.hasOwn(sChar,t[i])){
            sChar[t[i]]--;
        }else{
        return false; //not anagram
        }
    }


    const counts = Object.values(sChar);
    for(let i=0;i<counts.length;i++){
const count = counts[i];
if (count !== 0) return false;
    }
   return true;
}
}
