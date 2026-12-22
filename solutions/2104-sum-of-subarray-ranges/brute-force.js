// time: O(n^2)
// space: O(1)

/**
 * @param {number[]} nums
 * @return {number}
 */
const subArrayRanges = nums => {
    const n = nums.length;
    let result = 0;

    for (let i = 0; i < n; i++) {
        let min = Infinity;
        let max = -Infinity;
        for (let j = i; j < n; j++) {
            min = Math.min(min, nums[j]);
            max = Math.max(max, nums[j]);
            result += max - min;
        }
    }

    return result;
};
