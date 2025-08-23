
//Activity 4

let users = [
    {id: 1, name: "Alice"},
    {id: 2, name: "Bob"}
];

let userNames = users.map(user => user.name);
console.log(userNames);

// Result: ["Alice", "Bob"]





//Activity 5

let people = [
    {name: "Tom", age: 16},
    {name: "Jerry", age: 18},
    {name: "Spike", age: 22},
];

let adults = people.filter(person => person.age >= 18);
console.log(adults);

// Result: [{name:"Jerry", age:18}, {name:"Spike", age:22}]





//Activity 6

let people = [
    {name: "Alice", age: 25},
    {name: "Bob", age: 32},
    {name: "Charlie", age: 29},
];

let oldest = people.reduce((max, person) => person.age > max.age ? person : max, people[0]);
console.log(oldest);

// Result: { name: "Bob", age: 32 }