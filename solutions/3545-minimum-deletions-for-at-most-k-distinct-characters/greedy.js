// time: O(n)
// space: O(1)

/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
const minDeletion = (s, k) => {
    const freq = new Array(26).fill(0);
    let result = 0;

    for (const char of s) freq[char.charCodeAt(0) - 97]++;

    const nfreq = [];

    for (const f of freq) if (f) nfreq.push(f);

    nfreq.sort((a, b) => b - a);

    while (nfreq.length > k) result += nfreq.pop();

    return result;
};
