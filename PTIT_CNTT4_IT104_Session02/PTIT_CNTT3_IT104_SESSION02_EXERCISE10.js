const products = [
    { name: "A", price: 100, discount: 0.1, quantity: 2 },
    {
        name: "B",
        price: 200,
        discount: 0.2,
        quantity: 1,
        bulkDiscount: { minQuantity: 2, extraDiscount: 0.05 }
    },
    {
        name: "C",
        price: 300,
        discount: 0,
        quantity: 3,
        bulkDiscount: { minQuantity: 3, extraDiscount: 0.1 }
    }
];

function getOrderSummary(products) {
    let totalBeforeDiscount = 0;
    let totalAfterDiscount = 0;
    const details = products.map(product => {
        const {
            name,
            price,
            discount,
            quantity,
            bulkDiscount = {}
        } = product;

        const { minQuantity = Infinity, extraDiscount = 0 } = bulkDiscount;

        const baseDiscount = discount || 0;
        const applyExtra = quantity >= minQuantity;
        const totalDiscount = baseDiscount + (applyExtra ? extraDiscount : 0);

        const finalPrice = Math.round(price * (1 - totalDiscount));
        const subtotal = finalPrice * quantity;

        totalBeforeDiscount += price * quantity;
        totalAfterDiscount += subtotal;

        return {
            name,
            finalPrice,
            quantity,
            subtotal
        };
    });

    return {
        totalBeforeDiscount,
        totalAfterDiscount,
        details
    };
}

console.log(getOrderSummary(products));
  