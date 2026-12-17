// time: O()
// space: O()

/**
 * @param {number[]} nums
 * @return {number}
 */
const longestArithmetic = nums => {
    const n = nums.length;
    const prefix = new Array(n).fill(1);
    const suffix = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        if (i > 1 && nums[i - 2] - nums[i - 1] === nums[i - 1] - nums[i])
            prefix[i] = prefix[i - 1] + 1;
        else prefix[i] = 2;
    }

    for (let i = n - 2; i >= 0; i--) {
        if (i < n - 2 && nums[i + 1] - nums[i + 2] === nums[i] - nums[i + 1])
            suffix[i] = suffix[i + 1] + 1;
        else suffix[i] = 2;
    }

    let result = 0;

    for (let i = 2; i < n - 2; i++) {
        const prev = nums[i - 2] - nums[i - 1];
        const next = nums[i + 1] - nums[i + 2];
        const diff = nums[i - 1] - nums[i + 1];

        if (prev === next && 2 * prev === diff)
            result = Math.max(result, prefix[i - 1] + suffix[i + 1] + 1);
        else if (2 * next === diff)
            result = Math.max(result, suffix[i + 1] + 2);
        else if (2 * prev === diff)
            result = Math.max(result, prefix[i - 1] + 2);
        else result = Math.max(result, suffix[i + 1] + 1, prefix[i - 1] + 1);
    }

    result = Math.max(result, suffix[1] + 1, prefix[n - 2] + 1);
    result = Math.max(result, suffix[2] + 1, prefix[n - 3] + 1);

    const prev =
        nums[0] - nums[2] === 2 * (nums[2] - nums[3]) ? suffix[2] + 2 : 0;
    const next =
        nums[n - 3] - nums[n - 1] === 2 * (nums[n - 4] - nums[n - 3])
            ? prefix[n - 3] + 2
            : 0;

    result = Math.max(result, prev, next);

    return result;
};

// Examples:
console.log(longestArithmetic([76501, 84131, 91761, 99391, 7021, 14651]));

