// time: O(n)
// space: O(n)

/**
 * @param {string} s
 * @return {string}
 */
const resultingString = s => {
    const stack = [];

    const getIdx = char => char.charCodeAt(0) - 97;

    for (let i = 0; i < s.length; i++) {
        const char = s[i];

        if (stack.length) {
            const prev = stack[stack.length - 1];
            const diff = Math.abs(getIdx(char) - getIdx(prev));

            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }

        stack.push(char);
    }

    return stack.join('');
};
