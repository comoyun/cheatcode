// time: O(n)
// space: O(n)

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // so the idea is setA stores duplicate strings
    // setB stores unique strings

    // once you see a string that is already in setB,
    // you should move that string to setA (duplicates set)
    const setA = new Set();
    const setB = new Set();

    for (const str of arr) {
        // if str is known to be  a duplicate, skip!
        if (setA.has(str)) continue;
        if (setB.has(str)) {
            // this block runs when we find our first duplicate
            setA.add(str);
            // need to maintain unique strings here
            setB.delete(str);
            continue;
        }
        setB.add(str);
    }

    // if setB contains fewer than k strings, index k - 1 will be out of bounds
    // so this throws undefined, but it falls back to an empty string because of OR
    return [...setB][k - 1] || '';
};

