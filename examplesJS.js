// Arrays + funstions + spread operator

function arrSum (arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    console.log("Sum: " + sum)    
}

var arr1 = [5, 4, 2, 6];
arrSum(arr1);

var arr2 = [5, 4, 2, 6, 10]
arrSum(arr2);

var arr3 = [5, 4, 2, 6, 10, 10]
let arrSum3 = arrSum(arr3);
arrSum3;

function arrSumSave (arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    return sum; 
}

var arr4 = [5, 4, 2, 6, 10, 10, 10]
let arrSum4 = arrSumSave(arr4);
console.log("Sum: " + arrSum4);

function arrSumSpread (...arr) {
    var sum = 0;
    for (var i = 0; i < arr.length; i++) {
        sum += arr[i];
    }    
    console.log("Sum: " + sum)    
}

var arr5 = [5, 4, 2, 6, 40]
arrSumSpread(...arr5);

// pop — remove the last one
var arr6 = [5, 4, 2, 6, 50]
console.log(arr6);
arr6.pop();
console.log(arr6);

// shift — Deletes the first item
var arr7 = [5, 4, 2, 6, 60]
console.log(arr7);
arr7.shift();
console.log(arr7);

// unshift — Adds item to the first([0]) index
var arr8 = [5, 4, 2, 6, 70]
console.log(arr8);
arr8.unshift(8);
console.log(arr8);

// for in повертає індекси, for of повертає значення
var randArray = [5, 6, 7, 8];

for (var val in randArray) {
    console.log("For in: " + val)
}

var strArray = randArray.map(String);

for (var val of strArray) {
    console.log("For of: " + val)
}

// Objects
const cust1 = {
    name: "Tobi",
    surname: "Gants",
    status: "Active"
}
// Cycle through all the properties for the object
for (var prop in cust1) {
    if (cust1.hasOwnProperty(prop)) {
        console.log(prop);
    }
}

const colors = ["red", "green", "blue", "yellow"];
const [primary, ...others] = colors;
const user = { name: "Jim", age: 30, role: "dev" };
const { name, ...details } = user;
console.log(primary);
console.log(others);
console.log(name);
console.log(details);


const user2 = {
  name: "Alice",
  greet() {
    console.log(this.name);
  }
};
 
user2.greet(); // Alice

const greetFn = user2.greet;
greetFn.call(user); // Jim
greetFn.apply(user); // Jim

const greetFn2 = user2.greet.bind(user2);
greetFn2(); // Alice

const greetFn3 = greetFn2.bind(user);
greetFn3(); // Alice 

console.log(Object.getPrototypeOf(cust1));

//класний приклад коллбеку
const myArray = [2, 4, 6, 8];

// itemFromArray represents a single value from the array above such as `2`
// Hint: the arr.map() function is similar to looping through an array
function myCustomMapOperation(itemFromArray) {
  return itemFromArray * 2;
}

const newArray = myArray.map(myCustomMapOperation);

console.log(newArray); // [4, 8, 12, 16]
// кінець прикладу

// Deep Copy
const mushrooms1 = {
  amanita: ["muscaria", "virosa"],
};

const mushrooms2 = structuredClone(mushrooms1);

mushrooms2.amanita.push("pantherina");
mushrooms1.amanita.pop();

console.log(mushrooms2.amanita); // ["muscaria", "virosa", "pantherina"]
console.log(mushrooms1.amanita); // ["muscaria"]

// Shallow Copy
const mushrooms3 = {
  amanita: ["Hericium", "Grifola"],
};
const mushrooms4 = {...mushrooms3}
mushrooms4.amanita.push("Pleurotus");
console.log(mushrooms4.amanita); // [ 'Hericium', 'Grifola', 'Pleurotus' ]
console.log(mushrooms3.amanita); // [ 'Hericium', 'Grifola', 'Pleurotus' ]

const mushrooms5 = Object.assign({}, mushrooms4);
mushrooms5.amanita.pop();
console.log(mushrooms5.amanita); // [ 'Hericium', 'Grifola' ]
console.log(mushrooms4.amanita); // [ 'Hericium', 'Grifola' ]

// yield an object
function* getUser() {
  yield {
    name: "Alex",
    role: "Admin"
  };
  yield {
    name: "Teo",
    role: "User"
  };
}

const iterator = getUser();
console.log(iterator.next().value); // { name: "Alex", role: "Admin" }
console.log(iterator.next().value); // { name: "Teo", role: "User" }
