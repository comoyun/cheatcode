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

    for (let row = 0; row < n; row++) {
        for (let col = 0; col < m; col++) {
            if (land[row][col]) {
                let r = row;
                let c = col;
                while (c < m && land[r][c]) c++;
                while (r < n && land[r][c - 1]) r++;
                r--;
                c--;
                for (let i = row; i <= r; i++)
                    for (let j = col; j <= c; j++) land[i][j] = 0;
                result.push([row, col, r, c]);
            }
        }
    }

    return result;
};
