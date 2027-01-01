// time: O(log n)
// space: O(1)

/**
 * Definition for isBadVersion()
 *
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
const solution = isBadVersion => {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return n => {
        // there is monotonicity: once a version is bad, everything after it is bad too, so we can binary search
        // if mid is bad, it's either the first bad version or it could come earlier
        // if mid is good, the first bad version has to be to the right
        // when left and right are equal, that's the answer
        // this is lower bound binary  search.

        // to understand this template, think about invariants:
        // everything before left is good
        // everything at or after right is bad
        // if mid is good, jump left to mid + 1, so everything before left is still good
        // if mid is bad, move right to mid, so everything at or after right is bad
        // when left equals right, they meet exactly at the first bad version

        // if you ask "but couldn't there be an earlier bad one?"
        // no, everything before left is good, we kept that true the whole time, remember?
        // and left itself is bad since left === right, so it must be the first one!
        let left = 1;
        let right = n;
        while (left < right) {
            const mid = left + ((right - left) >> 1);
            if (isBadVersion(mid)) right = mid;
            else left = mid + 1;
        }
        return left;
    };
};

