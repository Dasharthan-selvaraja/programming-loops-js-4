let orders = [
    {id: 110, status: "pending" },
    {id: 111, status: "processing"},
    {id: 112, status: "shipped"},
    {id: 113, status: "deliverd"},
    {id: 114, status: "cancelled"},
    {id: 115, status: "pending"},

];

let count =0;

for (let order of orders){

    if( order.status == "pending" || order.status == "processing"){
        console.log(order.id ,"order can be cancelled");

        order.status = "cancelled";
        count++;
    }
    else if (order.status == "shipped" || order.status == "delivered"){
        console.log(order.id,"cannot cancel.")
    }
    else{
        console.log(order.id,"already cancelled");
    }
}
console.log("total eligible orders: ", count);