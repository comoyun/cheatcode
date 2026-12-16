// time: O(n)
// space: O(n)

/**
 * @param {number[]} nums
 * @return {number}
 */
const longestSubarray = nums => {
    const n = nums.length;

    if (n === 1) return 1;

    const prefix = new Array(n).fill(0);
    const suffix = new Array(n).fill(0);
    let result = 0;

    for (let i = 0; i < n; i++) {
        if (i === 0) prefix[i] = 1;
        else if (nums[i] >= nums[i - 1]) prefix[i] += prefix[i - 1] + 1;
        else prefix[i] = 1;
    }

    for (let i = n - 1; i >= 0; i--) {
        if (i === n - 1) suffix[i] = 1;
        else if (nums[i] <= nums[i + 1]) suffix[i] += suffix[i + 1] + 1;
        else suffix[i] = 1;
    }

    for (let i = 0; i < n; i++) {
        if (i === 0) result = Math.max(result, suffix[i + 1] + 1);
        else if (i === n - 1) result = Math.max(result, prefix[i - 1] + 1);
        else if (nums[i - 1] <= nums[i + 1])
            result = Math.max(result, prefix[i - 1] + suffix[i + 1] + 1);
        else result = Math.max(result, prefix[i - 1] + 1, suffix[i + 1] + 1);
    }

    return result;
};

