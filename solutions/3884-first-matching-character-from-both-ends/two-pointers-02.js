// time: O(n)
// space: O(1)

/**
 * @param {string} s
 * @return {number}
 */
const firstMatchingIndex = s => {
    let left = 0;
    let right = s.length - 1;

    while (left <= right) {
        if (s[left] === s[right]) return left;
        left++;
        right--;
    }

    return -1;
};
