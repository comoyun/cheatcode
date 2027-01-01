// time: O(n)
// space: O(n)

/**
 * @param {number[][]} edges
 * @return {number}
 */
const findCenter = edges => {
    // well if we have to find the center node
    // then we observe that all nodes have at least 2 neighbours
    // except the one in the center, which will have maximum number of
    // neighbours.
    // that is the clue
    const indegree = {};
    let max = 0;
    let result = 0;

    for (const [u, v] of edges) {
        indegree[v] ??= 0;
        indegree[u] ??= 0;
        indegree[v]++;
        indegree[u]++;

        if (indegree[u] > max) {
            max = indegree[u];
            result = u;
        }

        if (indegree[v] > max) {
            max = indegree[v];
            result = v;
        }
    }

    return result;
};
