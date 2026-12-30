// time: O(n)
// space: O(n)

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // this solution is pretty similar to ./hash-set.js
    // but instead of using two sets, we count each string's occurrence.
    // after going through the entire arr,
    // we go through it again, this time looking for
    // distinct strings (freq[str] === 1) and returning the kth
    // one.
    // i think this is much easier than all the other solutions
    const freq = {};

    for (const str of arr) {
        freq[str] ??= 0; // a fancy js trick that sets the default value to 0
        freq[str]++;
    }

    for (const str of arr) {
        if (freq[str] === 1) k--;
        if (k === 0) return str;
    }

    return '';
};
