// time: O()
// space: O()

class UnionFind {
    constructor(n) {
        this.parent = Array.from({ length: n }, (_, idx) => idx);
    }

    union(a, b) {
        const pa = this.find(a);
        const pb = this.find(b);

        if (pa === pb) return;

        this.parent[pb] = pa;
    }

    find(a) {
        if (a !== this.parent[a]) this.parent[a] = this.find(this.parent[a]);
        return this.parent[a];
    }
}

/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
const smallestStringWithSwaps = (s, pairs) => {
    s = s.split('');
    const n = s.length;
    const offset = 97;
    const uf = new UnionFind(n);
    const map = {};

    for (const [u, v] of pairs) uf.union(u, v);

    for (let i = 0; i < n; i++) {
        const p = uf.find(i);
        const idx = s[i].charCodeAt(0) - offset;

        map[p] ??= new Array(26).fill(0);
        map[p][idx]++;
    }

    for (let i = 0; i < n; i++) {
        const p = uf.find(i);

        for (let j = 0; j < 26; j++) {
            if (map[p][j]) {
                s[i] = String.fromCharCode(j + offset);
                map[p][j]--;
                break;
            }
        }
    }

    return s.join('');
};
