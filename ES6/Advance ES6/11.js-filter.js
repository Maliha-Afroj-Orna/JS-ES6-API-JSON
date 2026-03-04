// filter() --> condition fulfill korey amn sbgula k dibe --> positive
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log(evenNumbers); // [ 2, 4 ]

const friends = ['zaved', 'junayed', 'trishna', 'runa', 'tinni', 'tori'];
const nFriends = friends.filter((friend) => friend.startsWith('t'));
console.log(nFriends); // [ 'trishna', 'tinni', 'tori' ]

const students = [
    {name: 'rahim', age: 22},
    {name: 'karim', age: 25},
    {name: 'carry', age: 12},
    {name: 'nick', age: 32},
    {name: 'rana', age: 34},
    {name: 'mary', age: 29},
    {name: 'tonni', age: 42}
];

const olderStudents = students.filter((student) => student.age > 30);
console.log(olderStudents);