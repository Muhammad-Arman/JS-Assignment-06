// ==============================
// Question 1
// ==============================

let firstName = "Arman";
let lastName = "Hanif";
let age = 16;
let city = "Karachi";

console.log("First Name:", firstName);
console.log("Last Name:", lastName);
console.log("Age:", age);
console.log("City:", city);


// ==============================
// Question 2
// ==============================

let num1 = 50;
let num2 = 10;

console.log("Addition:", num1 + num2);
console.log("Subtraction:", num1 - num2);
console.log("Multiplication:", num1 * num2);
console.log("Division:", num1 / num2);
console.log("Modulus:", num1 % num2);


// ==============================
// Question 3
// ==============================

let count = 10;

console.log("Original Value:", count);

console.log("Post Increment:", count++);
console.log("After Post Increment:", count);

console.log("Pre Increment:", ++count);

console.log("Post Decrement:", count--);
console.log("After Post Decrement:", count);

console.log("Pre Decrement:", --count);


// ==============================
// Question 4
// ==============================

let x = 5;

console.log(x++); // 5
console.log(++x); // 7
console.log(x);   // 7


// ==============================
// Question 5
// ==============================

console.log((10 + 5) * 2); // 30
console.log(20 - 10 / 2);  // 15
console.log((20 - 10) / 2); // 5


// ==============================
// Question 6
// ==============================

let firstName1 = "Arman";
let lastName1 = "Hanif";

console.log("Hello " + firstName1 + " " + lastName1);


// ==============================
// Question 7
// ==============================

let userName = prompt("Enter your Name:");
let userCity = prompt("Enter your City:");

console.log("Hello " + userName);
console.log("Welcome to " + userCity);


// ==============================
// Question 8
// ==============================

let userAge = prompt("Enter your Age:");

if (userAge >= 18) {
    console.log("You are eligible to vote.");
}


// ==============================
// Question 9
// ==============================

let name = prompt("Enter your Name:");
let language = prompt("Enter your Favourite Programming Language:");

console.log("Hello " + name + "!");
console.log("Your favourite programming language is " + language + ".");