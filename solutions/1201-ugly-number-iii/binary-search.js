// time: O(log n)
// space: O(1)

/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
const nthUglyNumber = (n, a, b, c) => {
    n = BigInt(n);
    a = BigInt(a);
    b = BigInt(b);
    c = BigInt(c);

    const gcd = (a, b) => {
        while (b) {
            const temp = a % b;
            a = b;
            b = temp;
        }
        return a;
    };

    const lcm = (a, b) => (a * b) / gcd(a, b);

    const count = num => {
        return (
            num / a +
            num / b +
            num / c -
            num / lcm(a, b) -
            num / lcm(a, c) -
            num / lcm(b, c) +
            num / lcm(a, lcm(b, c))
        );
    };

    let left = [a, b, c].reduce((x, y) => (x < y ? x : y));
    let right = n * lcm(a, lcm(b, c));
    let result = -1;

    while (left <= right) {
        const mid = left + (right - left) / 2n;
        const cnt = count(mid);

        if (cnt >= n) {
            result = mid;
            right = mid - 1n;
        } else {
            left = mid + 1n;
        }
    }

    return Number(result);
};
