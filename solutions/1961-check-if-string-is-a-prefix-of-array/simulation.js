// time: O(n + m)
// space: O(1)

/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
const isPrefixString = (s, words) => {
    const n = s.length;
    let i = 0;

    for (const word of words) {
        for (let j = 0; j < word.length; j++) {
            if (i >= n) return false;
            if (word[j] !== s[i++]) return false;
        }
        if (i === n) return true;
    }

    return false;
};

