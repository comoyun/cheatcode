// time: O(n)
// space: O(1)

/**
 * @param {string} s
 * @return {number}
 */
const secondHighest = s => {
    // this approach is my favorite
    // you can apply this technique to other problems
    // so this works like heap, but much simpler
    let max1 = -1;
    let max2 = -1;

    for (const char of s) {
        // if char is a digit...
        if (char >= '0' && char <= '9') {
            // convert to integer
            const digit = +char;

            // this is the important part
            // the invariants are:
            // max1 holds the highest digit before char
            // max2 holds the second highest digit before char
            // if current digit is greater than max1, then it means
            // we found new highest digit!
            if (digit > max1) {
                // but we don't just update max1
                // the previous max1 is now the second largest digit (imagine like we're sliding the window)
                max2 = max1;
                max1 = digit;
            } else if (digit > max2 && digit < max1) {
                max2 = digit;
            }
        }
    }

    return max2;
};
