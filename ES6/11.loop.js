// Array-Looping
const numbers = [1, 2, 3, 4, 5];
// for-of
for(const number of numbers) {
    console.log(number);
}

// String-Looping
const str = "hello world";
// for-of
for(const element of str) {
    console.log(element);
}

// Object-Looping
const employee = { 
    name: 'John Doe', 
    position: 'Software Engineer',
    1: 'desk one',
    salary: 5000,
    'home-address': '123 dhaka, Bangladesh'
};
// for-in
for(const key in employee) {
    const value = employee[key];
    console.log(key, value);
}