// time: O(n)
// space: O(n)

class Cashier {
    constructor(n, discount, products, prices) {
        this.lookup = {};
        this.n = n;
        this.discount = (100 - discount) / 100;
        this.curr = 0;

        for (let i = 0; i < products.length; i++)
            this.lookup[products[i]] = prices[i];
    }

    getBill(product, amount) {
        this.curr++;
        let bill = 0;

        for (let i = 0; i < product.length; i++)
            bill += this.lookup[product[i]] * amount[i];

        if (this.curr % this.n === 0) bill *= this.discount;

        return bill;
    }
}

