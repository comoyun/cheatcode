// time: O()
// space: O()

/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
const friendRequests = (n, restrictions, requests) => {
    const restricted = Array.from({ length: n }, () => new Set());
    const result = [];

    class UnionFind {
        constructor(size) {
            this.parent = Array.from({ length: size }, (_, i) => i);
            this.rank = new Array(size).fill(0);
            this.components = size;
        }

        find(x) {
            if (this.parent[x] !== x)
                this.parent[x] = this.find(this.parent[x]);
            return this.parent[x];
        }

        union(x, y) {
            let rootX = this.find(x);
            let rootY = this.find(y);

            if (rootX === rootY) return false;

            if (this.rank[rootX] < this.rank[rootY])
                [rootX, rootY] = [rootY, rootX];

            this.parent[rootY] = rootX;

            if (this.rank[rootX] === this.rank[rootY]) this.rank[rootX]++;

            for (const node of restricted[rootY]) {
                restricted[node].delete(rootY);
                restricted[node].add(rootX);
                restricted[rootX].add(node);
            }

            restricted[rootY].clear();

            this.components--;
            return true;
        }

        connected(x, y) {
            return this.find(x) === this.find(y);
        }
    }

    const uf = new UnionFind(n);

    for (const [u, v] of restrictions) {
        restricted[u].add(v);
        restricted[v].add(u);
    }

    for (const [u, v] of requests) {
        const pu = uf.find(u);
        const pv = uf.find(v);

        if (restricted[pu].has(pv)) {
            result.push(false);
            continue;
        }

        result.push(true);
        uf.union(pu, pv);
    }

    return result;
};

