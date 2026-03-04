// const product = {
//     name: 'iPhone',
//     price: 799,
//     description: 'A smartphone by Apple'
// };

// const newPrice = product.price + 100;
// const phoneName = `This is ${product.name}`;

// declare a variable for the object property
// const price = product.price;
// const name = product.name



// Object

// const product = { name: 'iPhone', price: 799, brand: 'Apple'};
// left side er {name, price} --> right side e jodi akta object thake tahole left side e jodi amra second bracket {} diye kno akta property r name likhi i.e name/price tahole name/price namer akta variable create hobe and variable er value hobe right side er name/price property r value i.e iPhone/799 --> const name = product.name / const price = product.price

// variable => name, price
const {name, price} = { name: 'iPhone', price: 799, brand: 'Apple'};
console.log(name, price); // iPhone, 799

// variable name change = alias
const {price: phonePrice} = { name: 'iPhone', price: 200, brand: 'Apple'};
console.log(phonePrice); // 200

// default value
const {camera = '12MP'} = { name: 'iPhone', price: 200, brand: 'Apple'};
console.log(camera); // 12MP
const {camera2 = '12MP'} = { name: 'iPhone', price: 200, brand: 'Apple', camera2: '48MP'};
console.log(camera2); // 48MP

const user = {
    nam: 'Alex',
    address: 'dhaka',
    age: 40
}
const {nam} = user;
console.log(nam); // Alex


// Array

// const numbers = [10, 20, 30, 40];
const [first, second] = [10, 20, 30, 40];
console.log(first, second); // 10, 20

const [a, b, ...rest] = [50, 60, 70, 80, 90, 100];
console.log(a, b, ...rest); // 50, 60,   70,80,90,100

