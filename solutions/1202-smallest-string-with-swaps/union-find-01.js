// time: O()
// space: O()

class MyHeap {
    constructor() {
        this.heap = [];
    }

    push(char) {
        this.heap.push(char.charCodeAt(0));
        this.heapifyUp();
    }

    pop() {
        if (!this.length) return;
        if (this.length === 1) return String.fromCharCode(this.heap.pop());

        const rem = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown();

        return String.fromCharCode(rem);
    }

    get length() {
        return this.heap.length;
    }

    heapifyDown() {
        let curr = 0;

        while (true) {
            let min = curr;
            const left = curr * 2 + 1;
            const right = curr * 2 + 2;

            if (left < this.length && this.heap[left] < this.heap[min])
                min = left;

            if (right < this.length && this.heap[right] < this.heap[min])
                min = right;

            if (min === curr) break;

            [this.heap[curr], this.heap[min]] = [
                this.heap[min],
                this.heap[curr],
            ];

            curr = min;
        }
    }

    heapifyUp() {
        let curr = this.length - 1;

        while (curr > 0) {
            const parent = Math.floor((curr - 1) / 2);

            if (this.heap[curr] >= this.heap[parent]) break;

            [this.heap[curr], this.heap[parent]] = [
                this.heap[parent],
                this.heap[curr],
            ];

            curr = parent;
        }
    }
}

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
    const uf = new UnionFind(n);
    const map = {};

    for (const [u, v] of pairs) uf.union(u, v);

    for (let i = 0; i < n; i++) {
        const p = uf.find(i);

        map[p] ??= new MyHeap();
        map[p].push(s[i]);
    }

    for (let i = 0; i < n; i++) {
        const p = uf.find(i);
        s[i] = map[p].pop();
    }

    return s.join('');
};
