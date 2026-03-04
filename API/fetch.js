// fetch() -> returns an object -> returns promise - wait koro aktu, promise ami data dibo

// fetch('https://jsonplaceholder.typicode.com/todos/1') // returns promise
//       .then(res => res.json()) // returns promise
//       .then(data => console.log(data));

// const result = fetch('https://jsonplaceholder.typicode.com/todos/1');
// console.log(result);

const loadData = () => {
    fetch('https://jsonplaceholder.typicode.com/todos/1') // promise of response
        .then(res => res.json()) // promise of json data
        .then(data => console.log(data))
}
