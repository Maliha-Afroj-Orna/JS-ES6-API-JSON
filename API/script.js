console.log("Explore API");

const person = {
  name: "selim",
  fruit: "dalim",
  dish: "halim",
  friends: ["alim", "kolim", "lamim"],
  isRich: false,
  money: 34000,
};
console.log(person, typeof person);


// JSON --> JavaScript Object Notation
// JSON.stringify() -> convert to JSON
const personJSON = JSON.stringify(person);
console.log(personJSON, typeof personJSON);

// JSON.parse() -> convert to Object
const parseJSON = JSON.parse(personJSON);
console.log(parseJSON, typeof parseJSON);

