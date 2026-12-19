// time: O(n * m)
// space: O(r * c)

/**
 * @param {number[][]} mat
 * @param {number} r
 * @param {number} c
 * @return {number[][]}
 */
const matrixReshape = (mat, r, c) => {
    const n = mat.length;
    const m = mat[0].length;

    if (n * m !== r * c) return mat;

    const matrix = Array.from({ length: r }, () => new Array(c).fill(0));

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < m; j++) {
            const idx = i * m + j;
            const rr = (idx / c) | 0;
            const cc = idx % c;
            matrix[rr][cc] = mat[i][j];
        }
    }

    return matrix;
};

