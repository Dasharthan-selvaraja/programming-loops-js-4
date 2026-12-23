
let employees = [
    { name: "gob", salary: 50000, performance: 95 },
    { name: "ala shifak", salary: 40000, performance: 80 },
    { name: "hithu", salary: 30000, performance: 60 },
    { name: "asloof", salary: 45000, performance: 40 }
];

let totalSalary = 0;

for (let employee of employees) {

    console.log("Employee:", employee.name);

    if (employee.performance >= 90) {

        employee.salary = employee.salary + (employee.salary * 15 / 100);

    }
    else if (employee.performance >= 70) {

        employee.salary = employee.salary + (employee.salary * 10 / 100);

    }
    else if (employee.performance >= 50) {

        employee.salary = employee.salary + (employee.salary * 5 / 100);

    }
    else {

        console.log("No Salary Increment");

    }

    console.log("Updated Salary: Rs.", employee.salary);

    totalSalary = totalSalary + employee.salary;


}

console.log("Total Salary Expenditure: Rs.", totalSalary);
