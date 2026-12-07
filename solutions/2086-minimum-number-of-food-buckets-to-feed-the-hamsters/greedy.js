// time: O(n)
// space: O(n)

/**
 * @param {string} hamsters
 * @return {number}
 */
const minimumBuckets = hamsters => {
    let result = 0;
    const n = hamsters.length;
    hamsters = hamsters.split('');

    for (let i = 0; i < n; i++) {
        const curr = hamsters[i];

        if (curr === 'H') {
            if (i > 0 && hamsters[i - 1] === 'M') continue;

            if (i + 1 < n && hamsters[i + 1] === '.') {
                hamsters[i + 1] = 'M';
                result++;
            } else if (i > 0 && hamsters[i - 1] === '.') {
                hamsters[i - 1] = 'M';
                result++;
            } else {
                return -1;
            }
        }
    }

    return result;
};
