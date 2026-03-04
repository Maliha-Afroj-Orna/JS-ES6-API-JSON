function multiply (a, b) {
    a = a - 5;
    b = b - 10;
    console.log(a, b);
    return a * b;
}
// pass by value -> primitive type -> original value change korey na
let x = 10;
let y = 20;
console.log('Before calling: ', x, y); // 10, 20
const result = multiply(x, y);
console.log(result);
console.log('After calling: ', x, y); // 10, 20




function firstSum(arr1, arr2) {
    arr1[0] = 100;
    arr2[0] = 200;
    const first = arr1[0];
    const second = arr2[0];
    return first + second;
}
// pass by reference -> non-primitive type -> original value change korey
const num1 = [1, 2, 3];
const num2 = [4, 5, 6];
console.log('Before the function call: ', num1, num2); // [1,2,3], [4,5,6]
const output = firstSum(num1, num2);
console.log('After the function call: ', num1, num2); // [100,2,3], [200,5,6]
