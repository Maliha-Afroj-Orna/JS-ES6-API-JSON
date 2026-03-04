// ===  -> first checks data type, then checks value -> data type + value
console.log(2 === 2); // true
console.log(2 === 3); // false
console.log(2 === '2'); // false

// ==  -> converts only primitive data type, then checks only value -> does type coercion/convertion -> value
console.log(2 == 2); // true
console.log(2 == '2'); // true -> string '2' is converted to number 2 then compared
console.log(1 == true); // true -> true is converted to 1 then compared
console.log(0 == false); // true -> false is converted to 0 then compared
console.log(true == '1'); // true
console.log(false == '0'); // true
console.log(null == undefined); // true
console.log(NaN == NaN); // false
console.log([] == ''); // true
console.log([5] == '5'); // true
console.log({} == {}); // false
console.log([] == []); // false

console.log([5].toString());