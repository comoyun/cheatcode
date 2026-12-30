// time: O(n log n)
// space: O(n)

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // this time we optimize the brute-force solution a little
    // sorting the array rearranges same strings together
    // this allows us to identify duplicates using binary search

    const n = arr.length;
    const sorted = [...arr];
    sorted.sort();

    const duplicate = str => {
        let left = 0;
        let right = n - 1;
        let result = right;
        while (left <= right) {
            const mid = left + ((right - left) >> 1);
            if (sorted[mid] > str) right = mid - 1;
            else if (sorted[mid] < str) left = mid + 1;
            else {
                result = mid;
                right = mid - 1;
            }
        }
        return result + 1 < n && str === sorted[result + 1];
    };

    for (const str of arr) {
        if (duplicate(str)) continue;
        if (--k === 0) return str;
    }

    return '';
};
