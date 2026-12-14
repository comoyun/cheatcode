// time: O(m^2 * n)
// space: O(m * n)

/**
 * @param {number[][]} grid
 * @return {number}
 */
const countPyramids = grid => {
    const n = grid.length;
    const m = grid[0].length;
    let result = 0;

    const count = () => {
        const g = Array.from({ length: n }, () => new Array(m).fill(0));

        for (let i = 0; i < n; i++) {
            let streak = 0;

            for (let j = 0; j < m; j++) {
                if (grid[i][j]) {
                    streak++;
                    continue;
                }

                for (let k = j - 1; streak; k--, streak--) g[i][k] = j - 1;
            }

            for (let j = m - 1; streak; j--, streak--) g[i][j] = m - 1;
        }

        for (let i = 0; i < n; i++) {
            for (let j = 1; j < m - 1; j++) {
                if (!grid[i][j]) continue;

                for (let k = i + 1, width = 2; k < n; k++, width += 2) {
                    const half = width >> 1;
                    const left = j - half;
                    const right = j + half;

                    if (left < 0 || right >= m) break;
                    if (!g[k][left] || g[k][left] !== g[k][right]) break;

                    result++;
                }
            }
        }
    };

    count();

    grid.reverse();

    count();

    return result;
};

