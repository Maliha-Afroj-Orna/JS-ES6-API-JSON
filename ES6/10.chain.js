const employee = { 
    name: 'John Doe', 
    position: 'Software Engineer',
    1: 'desk one',
    salary: 5000,
    family: {
        father: 'altaf hossain',
        mother: {
            name: 'minara akter',
            age: 50
        }
    },
    'home-address': '123 dhaka, Bangladesh'
};

const value = employee.name;
console.log(employee.name); // John Doe
console.log(employee.family); // { father: 'altaf hossain', mother: { name: 'minara akter', age: 50 } }
console.log(employee.family.mother); // { name: 'minara akter', age: 50 }
console.log(employee.family.mother.age); // 50

// optional chaining --> jodi family/ mother thakey tahole check koro noile check koirona. Na thakle output hbe - undefined
console.log(employee.family?.mother?.age);