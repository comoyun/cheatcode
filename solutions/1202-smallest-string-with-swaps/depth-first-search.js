// time: O()
// space: O()

/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
const smallestStringWithSwaps = (s, pairs) => {
    const n = s.length;
    s = s.split('');
    const adjList = Array.from({ length: n }, () => []);
    const visited = new Array(n).fill(false);

    for (const [u, v] of pairs) {
        adjList[u].push(v);
        adjList[v].push(u);
    }

    const dfs = (node, group) => {
        for (const neighbour of adjList[node]) {
            if (visited[neighbour]) continue;
            visited[neighbour] = true;
            group.push(neighbour);
            dfs(neighbour, group);
        }
        return;
    };

    for (let i = 0; i < n; i++) {
        if (visited[i]) continue;

        const group = [i];
        visited[i] = true;
        dfs(i, group);

        const letters = group.map(idx => s[idx]);
        group.sort((a, b) => a - b);
        letters.sort();

        for (let j = 0; j < group.length; j++) s[group[j]] = letters[j];
    }

    return s.join('');
};

