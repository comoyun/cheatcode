// time: O(n * m)
// space: O(K)

/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
const matchReplacement = (s, sub, mappings) => {
    const n = s.length;
    const m = sub.length;
    const map = {};

    for (const [old, newChar] of mappings) {
        map[old] ??= new Set();
        map[old].add(newChar);
    }

    for (let i = 0; i < n; i++) {
        let ok = true;
        for (let j = 0; j < m; j++) {
            const ca = s[i + j];
            const cb = sub[j];

            if (ca !== cb && !(cb in map && map[cb].has(ca))) {
                ok = false;
                break;
            }
        }
        if (ok) return true;
    }

    return false;
};
