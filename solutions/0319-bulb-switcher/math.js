// time: O(sqrt(n))
// space: O(1)

/**
 * @param {number} n
 * @return {number}
 */
const bulbSwitch = n => {
    let result = 0;
    for (let i = 1; i * i <= n; i++) result++;
    return result;
};
