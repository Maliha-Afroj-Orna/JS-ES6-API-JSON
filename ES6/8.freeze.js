const king = { name: 'Mufasa', age: 55, kingdom: 'pride lands'};

// freeze --> can't delete, can't add, can't modify --> Read
Object.freeze(king);

// seal --> can't delete, can't add, can modify --> Read + Update
Object.seal(king);

// delete a property
delete king.age;
delete king.kingdom;

// add a property
king.queen = 'sraboni';

// change the value of a property
king.name = 'king simba';
console.log(king);