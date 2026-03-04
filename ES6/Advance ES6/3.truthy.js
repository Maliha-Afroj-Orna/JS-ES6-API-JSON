let data;
data = 0; // falsy
data = ''; // falsy 
data = '0'; // truthy
data = ' '; // truthy
data = false; // falsy
data = true; // truthy
data = null; // falsy
data = undefined; // falsy
data = {} // truthy
data = [] // truthy
data = NaN; // falsy

if(data) {
    console.log('Truthy');
} else {
    console.log('Falsy');
}


// let price = 22; // truthy
// price = 0; // falsy

// ! --> !true = false
let price = false;

if(!price) {
    console.log('Price is Falsy'); // Price is Falsy
}

// !! --> !!true = true
let value = 0;
if(!!value) {
    console.log('Value is Falsy');
}
