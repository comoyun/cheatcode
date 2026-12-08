// time: O(n)
// space: O(1)

/**
 * @param {number[]} nums
 * @return {number}
 */
const minimumAverageDifference = nums => {
    const n = nums.length;
    let min = Infinity;
    let prefix = 0;
    let total = 0;
    let result = -1;

    for (const num of nums) total += num;

    for (let i = 0; i < n; i++) {
        prefix += nums[i];
        const left = Math.floor(prefix / (i + 1));
        const right = n - i - 1 && Math.floor((total - prefix) / (n - i - 1));
        const diff = Math.abs(left - right);

        if (diff < min) {
            result = i;
            min = diff;
        }
    }

    return result;
};

