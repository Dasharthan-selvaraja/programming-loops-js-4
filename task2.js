let transaction = [5000,1500,6000,2500,8000,75000];

let highRisk = 0;
let totalAmount =0;

for (let amount of transaction){

    console.log("amount: rs ",amount);

    if(amount > 50000) {
        console.log("high risk transaction");
        highRisk++
    }
    else if (amount >= 10000 || amount <= 50000){
        console.log("needs verification");
    }
    else{
        console.log("normal transaction");
    }
    totalAmount = totalAmount +amount;
}

console.log("total high risk transaction: ", highRisk);
console.log("total transaction amount: rs.", totalAmount);