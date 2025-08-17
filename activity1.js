
var myName = "Johann";
console.log("My name is:", myName);

let myAge = "20";
console.log("My age is:", myAge, "(type:", typeof myAge + ")");

const PI = 3.1416;
console.log("PI value:", PI);

let isStudent;
if (parseInt(myAge) < 25) {
  isStudent = true;
} else {
  isStudent = false;
}
console.log("Am I a student?", isStudent);

let person = {
  name: "johann",
  age: 20,
  school: {
    elementary: "Dona Pilar Learning Center",
    highschool: "Holy Cross College of Sasa",
    college: "Holy Cross of Davao College"
  },
  hobbies: ["reading", "swimming", "coding"]
};
console.log("Person object:", person);

let colors = ["red", "blue", "green", "yellow", "blue", "purple"];
console.log("Colors array:", colors);

let fruits = ["apple", "banana", "cherry", "date"];
let reversedWords = [];

for (let i = 0; i < fruits.length; i++) {
  let fruit = fruits[i];
  let reversedWord = "";
  
  for (let j = fruits.length - 1; j >= 0; j--) {
    reversedWord += fruit[j];
  }
  
  reversedWords.push(reversedWord.toUpperCase());
}
console.log("Reversed and uppercase words:", reversedWords);


let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let evenNumbers = [];
let count = 0;

for (let number of numbers) {
  if (number > 20 && number % 2 === 0) {
    evenNumbers.push(number);
    count++;
  }
}

console.log(`Found ${count} numbers: [${evenNumbers}]`);