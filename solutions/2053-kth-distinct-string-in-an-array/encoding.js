// time: O(n)
// space: O(n)

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // strings are at most 5 letters, so we can
    // encode each string as an integer
    // base is 27 to avoid collisions and to make letters 1 indexed
    // everything else is the same as in ./hash-set.js
    const setA = new Set();
    const setB = new Set();

    const encode = str => {
        const base = 27;
        let encoded = 0;

        for (let i = 0; i < str.length; i++)
            encoded += base ** i * (str[i].charCodeAt(0) - 97 + 1);

        return encoded;
    };

    const decode = num => {
        const base = 27;
        let decoded = '';

        while (num) {
            const rem = num % base;
            decoded += String.fromCharCode(97 + rem - 1);
            num = Math.floor(num / base);
        }

        return decoded;
    };

    for (const str of arr) {
        let encoded = encode(str);

        if (setA.has(encoded)) continue;
        if (setB.has(encoded)) {
            setA.add(encoded);
            setB.delete(encoded);
            continue;
        }

        setB.add(encoded);
    }

    const unique = [...setB];
    if (unique.length < k) return '';

    return decode(unique[k - 1]);
};

