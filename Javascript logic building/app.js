
// Question 1 – Variables & Conditions

let age = prompt("Enter your age");

age = Number(age);

if (age >= 18) {
    console.log("You are eligible");
} else {
    console.log("You are not eligible");
}


// Question 2 – String Methods

let fullName = "muhammad hasan ashraf";

console.log("Uppercase:", fullName.toUpperCase());
console.log("Total Characters:", fullName.length);
console.log("Hasan Available:", fullName.includes("hasan"));


// Question 3 – If/Else & Operators

let number = 15;

if (number > 0) {
    console.log("Positive Number");
} else if (number < 0) {
    console.log("Negative Number");
} else {
    console.log("Zero");
}

if (number !== 0) {
    if (number % 2 === 0) {
        console.log("Even Number");
    } else {
        console.log("Odd Number");
    }
}


// Question 4 – For Loop

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// Question 5 – Array & Basic Methods

let students = ["Ali", "Ahmed", "Sara", "Usman"];

students.push("Hassan");

students.shift();

console.log("Total Students:", students.length);
console.log("Complete Array:", students);


// Question 6 – Functions & Conditions

function calculateGrade(marks) {

    if (marks >= 80) {
        console.log("A Grade");
    } else if (marks >= 70) {
        console.log("B Grade");
    } else if (marks >= 60) {
        console.log("C Grade");
    } else if (marks >= 50) {
        console.log("D Grade");
    } else {
        console.log("Fail");
    }
}

calculateGrade(85);
calculateGrade(75);
calculateGrade(65);
calculateGrade(55);
calculateGrade(40);


// Question 7 – For Loop & Array

let arr = [10, 25, 30, 45, 50, 65, 70];
let sum = 0;
for(i = 0; i < arr.length; i++){
    if(arr[i] > 30){
        console.log("this value is greater than 30:", arr[i])
    }
    sum += arr[i]
}

let average = sum / arr.length;

console.log("Total sum:", sum)
console.log("Average of arr:", average)



// Question 8 – String & For Loop

let str = "javascript";
let vowels = 0;
for (i = 0; i < str.length; i++){
    console.log(str[i])
    if("aeiou".includes(str[i])){
        vowels++
    }
}

console.log(`Total Vowels: ${vowels}`);


// Question 9 – Array & Logic Building

let numbers = [12, 45, 7, 89, 34, 2, 56];
let largest = numbers[0];
let smallest = numbers[0];

for (let i = 0; i < numbers.length; i++){
    if (numbers[i] > largest){
        largest = numbers[i]
    }
    if(numbers[i] < smallest){
    smallest = numbers[i]
    }
}

console.log("Largest in numbers arr:", largest);
console.log("Smallest in numbers arr:", smallest);