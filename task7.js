
let deliveries = [
    { id: 101, expected: 10, actual: 12 },
    { id: 102, expected: 15, actual: 15 },
    { id: 103, expected: 20, actual: 18 },
    { id: 104, expected: 12, actual: 16 },
    { id: 105, expected: 25, actual: 30 }
];

let lateCount = 0;
let longestDelay = 0;
let longestOrder = 0;

for (let delivery of deliveries) {

    console.log("Delivery ID:", delivery.id);

    if (delivery.actual > delivery.expected) {

        console.log("Late Delivery");

        lateCount++;

        let delay = delivery.actual - delivery.expected;

        if (delay > longestDelay) {

            longestDelay = delay;
            longestOrder = delivery.id;

        }

    }
    else if (delivery.actual == delivery.expected) {

        console.log("Delivered On Time");

    }
    else {

        console.log("Early Delivery");

    }



}

console.log("Total Late Deliveries:", lateCount);
console.log("Longest Delay Order ID:", longestOrder);
console.log("Longest Delay:", longestDelay, "Hours");
