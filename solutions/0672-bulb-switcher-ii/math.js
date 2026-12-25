// time: O(1)
// space: O(1)

/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
const flipLights = (n, presses) => {
    /*
        imagine we have to press following buttons 'presses' times
        1st button flips every bulb
        2nd button flips every even bulb
        3rd button flips every odd bulb
        4th button flips every 3k + 1 bulb (k from 0 to (n - 1) / 3))

        flipping every second and odd bulb is the same as flipping all bulbs

        even number of flips means no effect

        so we only care about odd number of flips

        order doesn't matter.
        so if 'presses' >= 4, then  all possibilities reduce to these:
        1
        2
        3
        4
        14
        24
        34
        11

    */

    if (presses === 0) return 1;
    if (n === 1) return 2;
    if (n === 2) return presses === 1 ? 3 : 4;
    if (presses === 1) return 4;
    if (presses === 2) return 7;
    return 8;
};
