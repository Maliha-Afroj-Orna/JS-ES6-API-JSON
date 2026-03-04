// find() --> condition fulfill korey amn first takey dibe
const students = [
    {name: 'rahim', age: 22},
    {name: 'karim', age: 25},
    {name: 'carry', age: 12},
    {name: 'nick', age: 32},
    {name: 'rana', age: 34},
    {name: 'mary', age: 29},
    {name: 'roni', age: 42}
];

const student = students.find((student) => student.name[0] == 'r');
console.log(student); // { name: 'rahim', age: 22 }
