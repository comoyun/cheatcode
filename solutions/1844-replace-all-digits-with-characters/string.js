// time: O(n)
// space: O(n)

/**
 * @param {string} s
 * @return {string}
 */
const replaceDigits = s => {
    s = s.split('');
    for (let i = 1; i < s.length; i += 2)
        s[i] = String.fromCharCode(s[i - 1].charCodeAt(0) + +s[i]);
    return s.join('');
};
