
let foods = [
    { name: "Rice", quantity: 10, order: 3 },
    { name: "Chicken", quantity: 5, order: 6 },
    { name: "Pizza", quantity: 0, order: 2 },
    { name: "Burger", quantity: 8, order: 4 }
];

for (let food of foods) {

    console.log("Food Item:", food.name);

    if (food.quantity == 0) {

        console.log("Item Out of Stock");

    }
    else if (food.quantity >= food.order) {

        console.log("Order Confirmed");

        food.quantity = food.quantity - food.order;

    }
    else {

        console.log("Order Rejected - Insufficient Quantity");

    }

    console.log("Remaining Quantity:", food.quantity);

}
