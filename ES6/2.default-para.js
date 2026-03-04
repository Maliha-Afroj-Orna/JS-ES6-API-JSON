function add(num1, num2) {
    const total = num1 + num2;
    // console.log(num1, num2, total);
}
// add(10, 20);
add(10); // NaN - Not A Number

/**
 * default parameter values:
 *      1. string - ''
 *      2. number [add] - 0
 *      3. number [multiply] - 1
 *      4. array - []
 *      5. object - {}
 *      6. boolean - false/true
 */

// default parameter
function add2(num1, num2 = 0) {
    const total = num1 + num2;
    console.log(num1, num2, total);
}
add2(10);
// add2(10, 60);


function fullName(first, last = '') {
    const name = first + ' ' + last;
    console.log(name);
}
// fullName('Maliha', 'Afroj');
fullName('kamruzzaman');


function multiply(num1, num2 = 1) {
    const result = num1 * num2;
    console.log(result);
}
multiply(5, 10);