const king = { name: 'Mufasa', age: 55, kingdom: 'pride lands'};
// keys / property
const keys = Object.keys(king);
console.log(keys); // [ 'name', 'age', 'kingdom' ]

// values
const values = Object.values(king);
console.log(values); // [ 'Mufasa', 55, 'pride lands' ]

// entries -> array of array -> 2D array
const entries = Object.entries(king);
console.log(entries); // [ [ 'name', 'Mufasa' ], [ 'age', 55 ], [ 'kingdom', 'pride lands' ] ]

