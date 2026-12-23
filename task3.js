
let patients = [1, 2, 3, 1, 4, 2, 3, 1];

let emergencyCount = 0;

for (let level of patients) {

    if (level == 1) {

        console.log("Critical Emergency");
        emergencyCount++;

    }
    else if (level == 2) {

        console.log("High Priority");

    }
    else if (level == 3) {

        console.log("Normal Priority");

    }
    else if (level == 4) {

        console.log("Low Priority");

    }

}


console.log("Immediate Treatment Patients:", emergencyCount);
