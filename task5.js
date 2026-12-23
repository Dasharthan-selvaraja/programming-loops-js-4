let students = [
    {name: "hithu", attendance: 80, marks: 60},
    {name: "gobi", attendance: 70, marks: 50},
    {name: "ruskan", attendance: 90, marks: 35},
    {name: "asith", attendance: 75, marks: 45},
    {name: "ala sifak", attendance: 60, marks: 30},
];

let eligibleCount =0;

for (let student of students) {

    console.log("Student:", student.name);

    if (student.attendance >= 75 && student.marks >= 40) {

        console.log("Eligible for Examination");
        eligibleCount++;

    }
    else {

        console.log("Not Eligible for Examination");

    }

}

console.log("Total Eligible Students:", eligibleCount);