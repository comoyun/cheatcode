// time: O(n * m)
// space: O(1)

/**
 * @param {number[][]} land
 * @return {number[][]}
 */
const findFarmland = land => {
    const n = land.length;
    const m = land[0].length;
    const result = [];
    const dirs = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
    ];

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (land[row][col]) {
                const stack = [[row, col]];
                land[row][col] = 0;
                let r1 = row;
                let c1 = col;
                let r2 = r1;
                let c2 = c1;

                while (stack.length) {
                    const [r, c] = stack.pop();

                    r2 = Math.max(r2, r);
                    c2 = Math.max(c2, c);

                    for (const [dr, dc] of dirs) {
                        const nr = dr + r;
                        const nc = dc + c;

                        if (nr < 0 || nr >= n || nc < 0 || nc >= m) continue;
                        if (!land[nr][nc]) continue;
                        land[nr][nc] = 0;

                        stack.push([nr, nc]);
                    }
                }

                result.push([r1, c1, r2, c2]);
            }
        }
    }

    return result;
};
