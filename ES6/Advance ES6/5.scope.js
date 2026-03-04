// global scope
const pi = 3.14; // global scope

add(2, 5);

// local scope / function scope
function add (a, b) {
    const factor = 0.5; // local Scope / function scope
    const result = (a + b) * factor + pi;
    const total = doubleIt(result);
    const value = addTwo(total);
    function addTwo(num) {
        num = num + pi;
        return num + 2;
    }

    return value;
};

function doubleIt(num) {
    return num * 2;
}

add(5, 10);
// console.log(factor, pi);


const multiply = (a, b) => {
    console.log(result);
    // TDZ --> Temporal Dead Zone
    const result = a * b;
    return result;
}

// block scope
if(true) {

}

while (true) {

}


const age = 22;

// Hoisting => declarations are moved to the top.
// TDZ (Temporal Dead Zone) => let/const exist but cannot be accessed before initialization.

