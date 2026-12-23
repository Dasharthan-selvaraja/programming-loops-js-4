let booking = [2,3.4,1,5];

let avilableRooms =10;
let confirmedCount = 0;

for (let rooms of booking){
    console.log("requested rooms:",rooms);

    if(avilableRooms >= rooms){
        console.log("booking confirmed");

        avilableRooms = avilableRooms - rooms;
        confirmedCount++
    }
    else{
        console.log("Booking Reject")
    }

    console.log("Remaining Rooms:", avilableRooms);
}

console.log("total confirmed booking:", confirmedCount);