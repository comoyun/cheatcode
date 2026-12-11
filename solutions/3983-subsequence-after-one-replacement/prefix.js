// time: O(n)
// space: O(n)

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
const canMakeSubsequence = (s, t) => {
    const n = s.length;
    const m = t.length;
    const prefix = new Array(m).fill(0);
    const suffix = new Array(m).fill(0);
    let j = 0;

    for (let i = 0; i < m; i++) {
        if (t[i] === s[j]) j++;
        if (j === n) return true;
        prefix[i] = j;
    }

    j = n - 1;

    for (let i = m - 1; i >= 0; i--) {
        if (t[i] === s[j]) j--;
        if (j === n) return true;
        suffix[i] = n - j - 1;
    }

    for (let i = 0; i < m; i++) {
        const prev = i > 0 ? prefix[i - 1] : 0;
        const next = i === m - 1 ? 0 : suffix[i + 1];
        if (prev + next + 1 === n) return true;
    }

    return { prefix, suffix };
};
