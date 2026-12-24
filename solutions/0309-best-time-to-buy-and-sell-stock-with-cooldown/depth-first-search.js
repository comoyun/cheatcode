// time: O(n * p)
// space: O(n * p)

/**
 * @param {number[]} prices
 * @return {number}
 */
const maxProfit = prices => {
    const n = prices.length;
    const memo = {};

    const dfs = (i, holding) => {
        if (i >= n) return 0;
        // since constraints are well below 10 ** 4, we can store
        // the memoization key numerically as string method gave MLE.
        // it reserves last 4 digits for storing index
        const key = holding * 10 ** 4 + i;

        if (key in memo) return memo[key];

        // so if we are holding something, then we have 2 options:
        // 1) skip
        // 2) sell

        // if we are NOT holding something, then we also have 2 options:
        // 1) skip stock
        // 2) buy stock

        // since we have to skip in either case, we can factor out that option
        // and call it outside if statement

        // profit may be negative
        let result = -Infinity;
        if (holding >= 0) {
            // subtracting holding price (the stock we bought earlier) from current stock price
            // gives the profit
            const profit = prices[i] - holding;
            result = Math.max(result, profit + dfs(i + 2, -1));
        } else {
            // we aren't holding any stock, so we have the option to buy one
            // we set holding to current stock price
            result = Math.max(result, dfs(i + 1, prices[i]));
        }

        // skip
        return (memo[key] = Math.max(result, dfs(i + 1, holding)));
    };

    return dfs(0, -1);
};

