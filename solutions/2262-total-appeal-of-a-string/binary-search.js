// time: O(n log n)
// space: O(1)

/**
 * @param {string} s
 * @return {number}
 */
const appealSum = s => {
    const n = s.length;
    const freq = Array.from({ length: 26 }, () => []);
    let result = 0;

    for (let i = 0; i < n; i++) freq[s[i].charCodeAt(0) - 97].push(i);

    const lowerBound = (idx, target) => {
        let left = 0;
        let right = freq[idx].length - 1;
        let result = -1;

        while (left <= right) {
            const mid = left + ((right - left) >> 1);
            if (freq[idx][mid] === target) {
                result = mid;
                break;
            } else if (freq[idx][mid] < target) {
                result = mid;
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return result >= 0 ? freq[idx][result] : -1;
    };

    for (let i = 0; i < n; i++)
        for (let j = 0; j < 26; j++) result += lowerBound(j, i) + 1;

    return result;
};
