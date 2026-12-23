
let customers = [2, 6, 8, 10, 12, 4, 9];

let limitCount = 0;
let totalData = 0;

for (let usage of customers) {

    console.log("Data Usage:", usage, "GB");

    if (usage < 5) {

        console.log("Low Usage");

    }
    else if (usage >= 5 && usage <= 9) {

        console.log("Normal Usage");

    }
    else {

        console.log("Data Limit Reached");

        limitCount++;

    }

    totalData = totalData + usage;



}

console.log("Customers Reached Data Limit:", limitCount);
console.log("Total Data Consumed:", totalData, "GB");
