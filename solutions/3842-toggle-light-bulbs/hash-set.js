// time: O(n log n)
// space: O(n)

/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
const toggleLightBulbs = bulbs => {
    const set = new Set();
    for (const bulb of bulbs) {
        if (set.has(bulb)) {
            set.delete(bulb);
            continue;
        }
        set.add(bulb);
    }

    return [...set].sort((a, b) => a - b);
};
