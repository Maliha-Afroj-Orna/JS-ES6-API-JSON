const numbers = [1, 2, 3, 4, 5];

// reduce(previous, current)
const total = numbers.reduce((acc, num) => acc + num, 0);
console.log(total);



// let sum = 0;
// for (const number of numbers) {
//     sum = sum + number;
// }
// console.log(sum);