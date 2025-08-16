
// 1. Create a variable using var to store your name.
var name = "Angela Babao";

// 2. Create a variable using let to store your age, but store it as a string, not a number.
let age = "19";

// 3. Create a constant PI with the value 3.1416 and try reassigning it — observe the error.
const PI = 3.1416;
console.log(PI);
// PI = 3.14; // Uncommenting this will cause TypeError: Assignment to constant variable.

// 4. Create variable boolean isStudent, but set it dynamically to true if your age is less than 25, otherwise false. 
let isStudent = Number(age) < 25;
console.log(isStudent);

// 5. Create an object person with nested properties
let person = {
    firstName: "Angela",
    lastName: "Babao",
    age: 19,
    address: {
        street: "Catalunan Grande",
        city: "Davao City",
        country: "Philippines"
    },
    hobbies: ["running", "coding", "reading"]
};

// 6. An array colors containing at least 5 color names (include at least one repeated value)
let colors = ["red", "blue", "pink", "purple", "pink"];


//---------------------------------------------------------//


// 1. Reverse and Transform

let words = ["apple", "banana", "grape", "kiwi"];
let transformed = [];

console.log("Original words:", words);

for (let i = 0; i < words.length; i++) {
    let reversed = "";
    for (let j = words[i].length - 1; j >= 0; j--) {
        reversed += words[i][j];
    }
    let result = reversed.toUpperCase();
    transformed.push(result);
    console.log(`"${words[i]}" → "${result}"`);
}

console.log("Transformed words:", transformed);


// 2. Filtering and Counting

let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let evenGreaterThan20 = [];

for (let number of numbers) {
    if (number > 20 && number % 2 === 0) {
        evenGreaterThan20.push(number);
    }
}

console.log(`Found ${evenGreaterThan20.length} numbers: [${evenGreaterThan20.join(', ')}]`); 