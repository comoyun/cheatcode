// time: O(n)
// space: O(1)

/**
 * @param {string} s
 * @return {number}
 */
const secondHighest = s => {
    // so idea is simple
    // mark every digit that exists
    // and return the second largest existing digit
    const exists = new Array(10).fill(false);

    for (const char of s) if (char >= '0' && char <= '9') exists[+char] = true;

    for (let i = 9; i >= 0; i--) {
        // if this digit exists...
        if (exists[i]) {
            // then we just have to find the next smaller existing digit
            for (let j = i - 1; j >= 0; j--) if (exists[j]) return j;
            // if we come this far, return -1 because no smaller digit exists
            return -1;
        }
    }

    return -1;
};
