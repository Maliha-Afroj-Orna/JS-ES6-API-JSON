/**
 * Null vs Undefined:
 *      1. Undefined -> value not assigned
 *      2. Null -> intentionally empty
 */

// undefined
let data;
console.log(data);


const sum = (a, b) => {
    console.log(a, b);
}
sum(5);


const student = {
    name: 'Robin',
    age: 22,
    salary: null
};
delete student.name;
console.log(student.age);
console.log(student.marks);
console.log(student.name);


const arr = [1, 2, 3, 4];
console.log(arr[2]);
console.log(arr[5]);

delete arr[1];
console.log(arr);
console.log(arr[1]);

// undefined
let number; // undefined
console.log(typeof undefined); // undefined

// null
let age = null;
console.log(typeof null); // object


// function e no return --> undefined
// just return, after return nothing --> undefined 
function test () {
    console.log('Hello');
    // return; 
}

const result = test(); 