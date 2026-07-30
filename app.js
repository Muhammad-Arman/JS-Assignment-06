// Question 1

let age = 16;

if (age >= 18) {
    console.log("You are eligible to vote.");
}

// Question 2

let marks = 65;

if (marks >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Question 3

let temperature = 35;

if (temperature > 30) {
    console.log("Hot Weather");
} else {
    console.log("Cool Weather");
}

// Question 4

let score = 85;

if (score >= 90) {
    console.log("Excellent");
} else if (score >= 80) {
    console.log("Very Good");
} else if (score >= 70) {
    console.log("Good");
} else {
    console.log("Need Improvement");
}


// Question 5

let isStudent = true;

if (isStudent) {
    console.log("You are a student.");
} else {
    console.log("You are not a student.");
}

// Question 6

let hasCNIC = true;
let hasLicense = false;

if (hasCNIC && hasLicense) {
    console.log("You are eligible to drive.");
} else {
    console.log("You are not eligible to drive.");
}

// Question 7

let isWeekend = false;
let isHoliday = true;

if (isWeekend || isHoliday) {
    console.log("Enjoy your day off!");
} else {
    console.log("Go to work.");
}

// Question 8

let userAge = Number(prompt("Enter your age:"));

if (userAge >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}

// Question 9

let name = prompt("Enter your name:");
let age2 = Number(prompt("Enter your age:"));
let city = prompt("Enter your city:");

if (age2 >= 18) {
    console.log("Welcome " + name + "!");
    console.log("You are eligible.");
    console.log("City: " + city);
} else {
    console.log("Sorry " + name + "!");
    console.log("You are not eligible.");
}