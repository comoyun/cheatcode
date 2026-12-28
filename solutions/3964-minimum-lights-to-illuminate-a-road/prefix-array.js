// time: O(n)
// space: O(n)

/**
 * @param {number[]} lights
 * @return {number}
 */
const minLights = lights => {
    // every additional bulb illuminates at most 3 cells

    // there can be working bulbs so we need to separate
    // every position that doesn't get light, further referred to
    // as dark positions

    // the maximum number of bulbs we can install is the count
    // of all the dark positions

    // suppose we're given the following lights array:
    // [0, 0, 1, 0, 0,  0, 1]
    // here there is bulb installed already at 2, 6 indices
    // and they have a radius of 1, so they illuminate only their
    // adjacent neighbours, so that leaves us with 2 dark positions that are
    // so far separated that one additional bulb can't illuminate them
    // all, so we are forced to use 2 additional bulbs

    // but if we have contiguous dark positions like in here:
    // [0, 0, 0, 0, 0, 0, 0, 1, 0]
    // to be greedy, we can use ceil(streak/3) bulbs. we use ceil
    // because when the division leaves a remainder, that means we
    // still have dark positions left so we need to install one more bulb
    // to account for them

    // to efficiently know if the current position is dark,
    // we can use prefix and suffix arrays.
    // suffix array tells us whether there's a future bulb powerful
    // enough to illuminate the current position.
    // prefix array tells us whether there's a previous bulb powerful
    // enough to illuminate the current position.
    const n = lights.length;
    const bright = new Array(n).fill(false);
    let result = 0;

    // this is to make math work
    for (let i = 0; i < n; i++) if (!lights[i]) lights[i] = -1;

    let prev = 0;
    for (let i = n - 1; i >= 0; i--) {
        // adding 1 to lights[i] is necessary
        // otherwise lights with 1 power only illuminate its
        // own position, but in this problem, light position doesn't count
        const curr = Math.max(lights[i] + 1, Math.max(prev - 1, 0));
        bright[i] = curr > 0;
        prev = curr;
    }

    prev = 0;
    for (let i = 0; i < n; i++) {
        const curr = Math.max(lights[i] + 1, Math.max(prev - 1, 0));
        // current position could be bright already (light coming from future)
        // so if there is no bulb that stretches this far from the past, then we consider
        // its own default value
        bright[i] = bright[i] || curr > 0;
        prev = curr;
    }

    let idx = 0;
    while (idx < n) {
        let count = 0;
        // count consecutive dark positions to greedily calculate
        // additional bulbs to be installed
        while (idx + count < n && !bright[idx + count]) count++;
        result += Math.ceil(count / 3);
        // truthy count means we found at least one dark position
        // so we need to jump over them to the first bright position
        // or to the end of the array
        if (count) idx += count;
        // we jump once on bright positions
        else idx++;
    }

    return result;
};
