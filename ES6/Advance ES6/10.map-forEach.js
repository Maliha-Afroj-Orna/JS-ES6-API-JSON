// array
// const numbers = [1, 2, 3, 4, 5];

// const doubled = [];
// for(const number of numbers) {
//     doubled.push(number * 2);
// }

// const doubleIt = num => num * 2;
// const doubled = numbers.map(doubleIt);


// map() is used for -> array
const numbers = [1, 2, 3, 4, 5];

// map() --> returns a new array
const doubled = numbers.map(num => num * 2); // [ 2, 4, 6, 8, 10 ]
console.log(doubled);

const squared = numbers.map(num => num * num); // [ 1, 4, 9, 16, 25 ]
console.log(squared);

const friends = ['karim', 'rohim', 'talim', 'jalim'];
const firstLetters = friends.map(friend => friend[0]); // [ 'k', 'r', 't', 'j' ]
console.log(firstLetters);

const products = [
    {name: 'laptop', price: 71000},
    {name: 'mobile', price: 21000},
    {name: 'tablet', price: 52000},
];
const prices = products.map(product => product.price * 2); 

const names = products.map((product, index, productsArray) => {
    upperCaseName = product.name.toUpperCase();
    console.log(index, upperCaseName, productsArray); 
    /**
     * 0 LAPTOP [
                    { name: 'laptop', price: 71000 },
                    { name: 'mobile', price: 21000 },
                    { name: 'tablet', price: 52000 }
                ]
     * 1 MOBILE [
                    { name: 'laptop', price: 71000 },
                    { name: 'mobile', price: 21000 },
                    { name: 'tablet', price: 52000 }
                ]
     * 2 TABLET [
                    { name: 'laptop', price: 71000 },
                    { name: 'mobile', price: 21000 },
                    { name: 'tablet', price: 52000 }
                ]
     */
    return upperCaseName;
})

console.log(prices); // [ 142000, 42000, 104000 ]
console.log(names); // [ 'LAPTOP', 'MOBILE', 'TABLET' ]


// forEach() --> it is exactly like map() --> does not return anything
products.forEach((product) => console.log(product.name)); // laptop mobile tablet
