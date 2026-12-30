// time: O(n)
// space: O(n)

class Node {
    constructor() {
        this.children = {};
        this.freq = 0;
    }
}

class Trie {
    constructor() {
        this.root = new Node();
    }

    insert(str) {
        let curr = this.root;
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            curr.children[char] ??= new Node();
            curr = curr.children[char];
        }
        curr.freq++;
    }

    getFreq(str) {
        let curr = this.root;
        for (let i = 0; i < str.length; i++) {
            const char = str[i];
            if (char in curr.children) {
                curr = curr.children[char];
                continue;
            }
            return 0;
        }
        return curr.freq;
    }
}

/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
const kthDistinct = (arr, k) => {
    // fit fillion usulda yechsa bo'ladiku buni :)
    // this time i used a trie, it kind of behaves like a hash set

    // practicing these data structures refreshes my mind
    // and implementation speed
    const trie = new Trie();

    for (const str of arr) trie.insert(str);
    for (const str of arr) {
        if (trie.getFreq(str) === 1) k--;
        if (!k) return str;
    }

    return '';
};
