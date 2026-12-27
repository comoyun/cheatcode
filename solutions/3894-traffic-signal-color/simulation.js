// time: O(1)
// space: O(1)

/**
 * @param {number} timer
 * @return {string}
 */
const trafficSignal = timer => {
    // no thinkin' simulate as described...
    if (timer === 0) return 'Green';
    if (timer === 30) return 'Orange';
    if (timer > 30 && timer <= 90) return 'Red';
    return 'Invalid';
};
