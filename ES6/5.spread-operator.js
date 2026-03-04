const max = Math.max(1, 3, 5, 8, 2);
console.log(max);

// ... => spread operator => converts number of array to just numbers
const numbers = [1, 3, 4, 76, 8];
const max2 = Math.max(...numbers);
console.log(numbers); // [1, 3, 4, 76, 8]
console.log(...numbers); // 1, 3, 4, 76, 8
console.log(max2);

const params = [45, 12, 3];
function sum (x, y, z) {
    return x + y + z;
}
const result = sum(...params);
console.log(result);

// const arr1 = [1, 2, 3];
// const arr2 = arr1;
// arr2.push(4);
// console.log(arr1);
// console.log(arr2);

// array
const arr1 = [1, 2, 3];
const arr2 = [11, ...arr1, 66, 77];
// arr2.push(4);
console.log(arr1); // [1, 2, 3]
console.log(arr2); // [11, 1, 2, 3, 66, 77]

// object
const person = {name: 'Alice', age: 30};
const person2 = {...person, salary: 5000};
console.log(person); // { name: 'Alice', age: 30 }
console.log(person2); // { name: 'Alice', age: 30, salary: 5000 }

