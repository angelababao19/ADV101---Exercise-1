
//Activity 1

let persons = [
    {id: 1, name: "Alice", age: 28},
    {id: 2, name: "Bob", age: 22},
    {id: 3, name: "Charlie", age: 30},
];

function updatePerson (id, person){
    const idx = persons.findIndex(p => p.id === id);
    if (idx !== -1) {
        persons[idx] = { ...persons[idx], ...person };
    }
}

updatePerson(2, {name: "Robert", age: 26});

console.log(persons);





//Activity 2

function isValidPassword(password) {
    const uppercase = password.match(/[A-Z]/g) || [];
    const digit = /\d/.test(password);
    const symbol = /[_!?\*]/.test(password);
    return (uppercase.length >= 3) && digit && symbol;
}

console.log(isValidPassword("PASsword123!")); // true
console.log(isValidPassword("pass")); // false





//Activity 3

function areValuesUnique(numbers){
    return new Set(numbers).size === numbers.length;
}

console.log(areValuesUnique([1, 2, 3, 4])); // true
console.log(areValuesUnique([1, 2, 2, 4])); // false