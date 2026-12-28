// time: O(n)
// space: O(n)

/**
 * @param {number[]} lights
 * @return {number}
 */
const minLights = lights => {
    // this is a much cleaner solution

    // here we use the difference array technique
    // to efficiently mark illuminated positions.

    const n = lights.length;

    // difference array has a length of n + 1 because
    // a bulb's lighting range can extend beyond index n - 1
    // so we subtract the contribution at index n,
    // and we only go upto n - 1 index so we don't care
    // if any bulb lights outside of array
    const diff = new Array(n + 1).fill(0);
    let sum = 0;
    let result = 0;
    let streak = 0;

    for (let i = 0; i < n; i++) {
        const light = lights[i];

        if (!light) continue;

        const left = Math.max(0, i - light);
        const right = Math.min(i + light + 1, n);
        diff[left]++;
        diff[right]--;
    }

    for (let i = 0; i < n; i++) {
        sum += diff[i];

        if (sum) {
            // greedily calculate how many bulbs to intall
            // based on contiguous dark positions
            result += Math.ceil(streak / 3);
            streak = 0;
            continue;
        }

        streak++;
    }

    result += Math.ceil(streak / 3);
    return result;
};
