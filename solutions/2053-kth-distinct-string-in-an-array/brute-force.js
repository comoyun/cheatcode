// time: O(n * n)
// space: O(1)

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // so this is brute force approach
    // it doesn't use any memory 

    // we check if a letter occurs elsewhere
    // if it doesn't, then it is unique
    // that means we're one step closer to k
    // once k becomes 0, that's when we have found kth
    // unique character and immediately return it
    const n = arr.length;

    for (let i = 0; i < n; i++) {
        let uniq = true;
        for (let j = 0; j < n; j++) {
            // don't mistakenly assume it is duplicate
            if (i === j) continue;
            if (arr[j] === arr[i]) {
                uniq = false;
                break;
            }
        }
        if (uniq) k--;
        if (!k) return arr[i];
    }

    // reaching this point would mean there are
    // less than k unique characters
    return '';
};
