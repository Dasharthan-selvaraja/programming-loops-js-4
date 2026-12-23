
let products = [
    { name: "Laptop", stock: 5, order: 2 },
    { name: "Phone", stock: 3, order: 4 },
    { name: "Mouse", stock: 0, order: 1 },
    { name: "Keyboard", stock: 10, order: 3 }
];

let confirmedCount = 0;

for (let product of products) {

    console.log("Product:", product.name);

    if (product.stock == 0) {

        console.log("Product Unavailable");

    }
    else if (product.stock >= product.order) {

        console.log("Order Confirmed");

        product.stock = product.stock - product.order;

        confirmedCount++;

    }
    else {

        console.log("Order Rejected - Insufficient Stock");

    }

    console.log("Available Stock:", product.stock);


}

console.log("Total Confirmed Orders:", confirmedCount);
