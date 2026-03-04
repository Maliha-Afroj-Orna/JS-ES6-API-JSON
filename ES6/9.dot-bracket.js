const employee = { 
    name: 'John Doe', 
    position: 'Software Engineer',
    1: 'desk one',
    salary: 5000,
    'home-address': '123 dhaka, Bangladesh'
};
// dot notation
console.log(employee.name);

const salary = employee.salary;

// bracket notation
console.log(employee['name']);
console.log(employee['home-address']);
console.log(employee[1]);

const money = employee['salary'];

const key = 'position';
console.log(employee[key]);


