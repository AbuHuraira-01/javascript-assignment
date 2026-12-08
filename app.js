// Task one
// (Write a script to greet your website visitor using JS alert box)

// Answer

alert("Welcome to my website!");

// Task two 
// Write a script to display following message on your web page

// Answer

alert("Welcome to JS land...")

// Task three
// Use line break in alert message

// Answer 

alert("Welcome to JS land...\nHappy Coding!")

// task four 
// Two alerts in sequence 

// Answer 

alert("Welcome to JS land...")
alert("Welcome to JS land...\nHappy Coding!")

// Task 5
// Generate the message through browser’s developer 

// Answer 

// First we open the browser dev tool by pressing f12 then wo click on the
// console tab and write alert("Hello... i can run JS through my web browser's console")


// Task 6
// using alert in our project html coda also known as inline JS 

// Answer 

// <button onclick="alert('Welcome')" style="background-color: bisque; border: 1px solid rgb(7, 7, 7); padding: 15px; border-radius: 40px;">Inline JavaScript</button>
// btw i also wrote this code in my html file

// Task 7 
// behaviour of execution in javascript

// Answer shown in html file. line no #7 to #20






// CHAPTER 2 

// Q1: Declare a variable called username

var username;

// Q2: Declare myName and assign your full name

var myName = "Abu Huraira";

// Q3: Declare message, assign "Hello World", show in alert

var message = "hello world!";

alert(message);

// Q4: Student bio data in variables, shown in alert boxes

var name = "Abu Huraira";
var age = 18;
var course = "Modern Web Dev";

alert(name);
alert(age);
alert(course);

// Q5: PIZZA pattern using ONE variable (\n = new line)

var pizza = "pizza\npizz\npiz\npi\np";
alert(pizza);

// Q6: Email with string concatenation

var email = "user@gmail.com";
alert("my email is, " + email)

// Q7: Book variable with concatenation

var book = "'A smarter way to learn JavaScript'";
alert("I am trying to learn from the Book " + book);

// Q8: Display text in browser through JS

document.write("Yah! I can write HTML content through JavaScript")

// Q9: Store special string, show in alert and browser

var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬"
alert(design);
document.write("<br>" + design)

// Chapter 3

// Q1: age variable, show in alert

var age = 18;
alert("i am " + age + " years old");

// Q2: Track visits, show on page

var visits = 14;
alert("you have visited this site " + visits + " times");
document.write("you have visited this site " + visits + " times<br><br>");

// Q3: birthYear + its data type in browser

var birthYear = 2008;
document.write("my birth year is " + birthYear + "<br>");
document.write("data type of my declared variable is " + typeof birthYear + "<br><br>");

// Q4: Clothing store order

var visitorName = "John Doe";
var productTitle = "T-shirt";
var quantity = 5; 

document.write("<b>" + visitorName + " </b>" + "ordered" + "<b> " + quantity + "  " + "</b>" + "<b>" + productTitle + "</b>(s) " + "on XYZ Clothing Store");




// CHAPTER 4 (Variable Names: Legal & Illegal)

// Q1: Declare 3 variables in one statement

var firstName = "Abu", lastName = "Huraira", city = "Lahore";

// Q2: Declare 5 legal & 5 illegal variable names

// Legal names
var studentName;
var _totalMarks;
var $price;
var user1;
var my_age;

// Illegal names (commented out because they give a syntax error and stop the whole file)
// var 1stName;      // cannot start with a number
// var first-name;   // hyphen (-) is not allowed
// var my name;      // spaces are not allowed
// var @email;       // @ symbol is not allowed
// var var;          // "var" is a JS keyword

// Q3: Display naming rules in browser

document.write("<br><br>Chapter 4<br><br>");
document.write("Rules for naming JS variables<br>");
document.write("Variable names can only contain letters, numbers, $ and _. For example: <b>$my_1stVariable</b><br>");
document.write("Variables must begin with a letter, $ or _. For example: <b>$name, _name or name</b><br>");
document.write("Variable names are case sensitive<br>");
document.write("Variable names should not be JS keywords<br>");




// CHAPTER 5 (Math Expressions)

document.write("<br>Chapter 5<br><br>");

// Q1: Add two numbers in a new variable

var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

// Q2: Subtraction, multiplication, division & modulus

var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;
document.write("Subtraction of " + num1 + " and " + num2 + " is " + subtraction + "<br>");
document.write("Multiplication of " + num1 + " and " + num2 + " is " + multiplication + "<br>");
document.write("Division of " + num1 + " and " + num2 + " is " + division + "<br>");
document.write("Modulus of " + num1 + " and " + num2 + " is " + modulus + "<br><br>");

// Q3: Declare, initialize, increment, add, decrement, remainder

var value;
document.write("Value after variable declaration is: " + value + "<br>");
value = 5;
document.write("Initial value: " + value + "<br>");
value++;
document.write("Value after increment is: " + value + "<br>");
value = value + 7;
document.write("Value after addition is: " + value + "<br>");
value--;
document.write("Value after decrement is: " + value + "<br>");
var remainder = value % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// Q4: Movie tickets

var ticketPrice = 600;
var totalTickets = 5;
var ticketCost = ticketPrice * totalTickets;
document.write("Total cost to buy " + totalTickets + " tickets to a movie is " + ticketCost + "PKR<br><br>");

// Q5: Multiplication table

var tableNum = 4;
document.write("Table of " + tableNum + "<br>");
document.write(tableNum + "x1=" + tableNum * 1 + "<br>");
document.write(tableNum + "x2=" + tableNum * 2 + "<br>");
document.write(tableNum + "x3=" + tableNum * 3 + "<br>");
document.write(tableNum + "x4=" + tableNum * 4 + "<br>");
document.write(tableNum + "x5=" + tableNum * 5 + "<br>");
document.write(tableNum + "x6=" + tableNum * 6 + "<br>");
document.write(tableNum + "x7=" + tableNum * 7 + "<br>");
document.write(tableNum + "x8=" + tableNum * 8 + "<br>");
document.write(tableNum + "x9=" + tableNum * 9 + "<br>");
document.write(tableNum + "x10=" + tableNum * 10 + "<br><br>");

// Q6: Temperature converter

var celsius = 25;
var toFahrenheit = (celsius * 9 / 5) + 32;
document.write(celsius + "C is " + toFahrenheit + "F<br>");

var fahrenheit = 70;
var toCelsius = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "F is " + toCelsius + "C<br><br>");

// Q7: Shopping cart checkout

var item1Price = 650;
var item2Price = 100;
var item1Qty = 3;
var item2Qty = 7;
var shippingCharges = 100;
var cartTotal = (item1Price * item1Qty) + (item2Price * item2Qty) + shippingCharges;

document.write("Shopping Cart<br>");
document.write("Price of item 1 is " + item1Price + "<br>");
document.write("Quantity of item 1 is " + item1Qty + "<br>");
document.write("Price of item 2 is " + item2Price + "<br>");
document.write("Quantity of item 2 is " + item2Qty + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + cartTotal + "<br><br>");

// Q8: Percentage

var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;

document.write("Marks Sheet<br>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

// Q9: Currency to PKR in a single expression

var totalPKR = (10 * 104.80) + (25 * 28);
document.write("Currency in PKR<br>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");

// Q10: Add 5, multiply by 10, divide by 2 in a single expression

var startNum = 10;
var finalResult = (startNum + 5) * 10 / 2;
document.write("Result of ((" + startNum + " + 5) x 10) / 2 is " + finalResult + "<br><br>");

// Q11: Age calculator

var currentYear = 2026;
var personBirthYear = 2008;
var possibleAge1 = currentYear - personBirthYear;
var possibleAge2 = possibleAge1 - 1;

document.write("Age Calculator<br>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + personBirthYear + "<br>");
document.write("They are either " + possibleAge2 + " or " + possibleAge1 + " years old<br><br>");

// Q12: The Geometrizer

var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write("The Geometrizer<br>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

// Q13: Lifetime supply calculator

var favouriteSnack = "chocolate chip";
var currentAge = 18;
var maxAge = 65;
var perDay = 3;
var lifetimeSupply = (maxAge - currentAge) * 365 * perDay;   // years x days in a year x snacks per day

document.write("The Lifetime Supply Calculator<br>");
document.write("Favourite Snack: " + favouriteSnack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + lifetimeSupply + " " + favouriteSnack + " to last you until the ripe old age of " + maxAge + "<br><br>");




// CHAPTER 9 - 11 (User Input & Conditional Statements)

document.write("Chapter 9 - 11<br><br>");

// Q1: City input

var userCity = prompt("Enter your city name");
if (userCity === "Karachi") {
    alert("Welcome to city of lights");
}

// Q2: Gender input

var gender = prompt("Enter your gender (male / female)");
if (gender === "male") {
    alert("Good Morning Sir");
}
if (gender === "female") {
    alert("Good Morning Ma'am");
}

// Q3: Traffic signal

var signal = prompt("Enter traffic signal color (red / yellow / green)");
if (signal === "red") {
    alert("Must Stop");
} else if (signal === "yellow") {
    alert("Ready to move");
} else if (signal === "green") {
    alert("Move now");
} else {
    alert("Invalid signal color");
}

// Q4: Fuel check

var fuel = prompt("Enter remaining fuel in your car (in litres)");
if (fuel < 0.25) {
    alert("Please refill the fuel in your car");
}

// Q5: Run these scripts & record outputs

// a) ++a makes a = 5 first, then compares 5 === 5 -> TRUE, alert shows
var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true");
}

// b) b++ compares old value 82 === 83 -> FALSE, no alert (b becomes 83 after)
var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true");
}

// c) Output: "condition 2 is true" and "condition 4 is true"
//    condition 1: c++ compares 12 === 13 -> false (c becomes 13)
//    condition 2: 13 === 13 -> true
//    condition 3: ++c makes c = 14, 14 < 14 -> false
//    condition 4: 14 === 14 -> true
var c = 12;
if (c++ === 13) {
    alert("condition 1 is true");
}
if (c === 13) {
    alert("condition 2 is true");
}
if (++c < 14) {
    alert("condition 3 is true");
}
if (c === 14) {
    alert("condition 4 is true");
}

// d) 22000 === 22000 -> TRUE, "The cost equals" shows
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
    alert("The cost equals");
}

// e) only "True" shows, if(false) never runs
if (true) {
    alert("True");
}
if (false) {
    alert("False");
}

// f) strings compare letter by letter: "car" vs "cat", 'r' comes before 't' -> TRUE, alert shows
if ("car" < "cat") {
    alert("car is smaller than cat");
}

// Q6: Marks sheet with grade

var subject1 = parseInt(prompt("Enter marks of subject 1"));
var subject2 = parseInt(prompt("Enter marks of subject 2"));
var subject3 = parseInt(prompt("Enter marks of subject 3"));
var maxMarks = parseInt(prompt("Enter total marks (e.g. 300)"));

var marksObtained = subject1 + subject2 + subject3;
var resultPercentage = (marksObtained / maxMarks) * 100;
var grade;
var remarks;

if (resultPercentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (resultPercentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (resultPercentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("Marks Sheet<br>");
document.write("Total marks : " + maxMarks + "<br>");
document.write("Marks obtained : " + marksObtained + "<br>");
document.write("Percentage : " + resultPercentage + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks + "<br><br>");

// Q7: Guess game

var secretNumber = 7;
var guess = parseInt(prompt("Guess the secret number (1 to 10)"));
if (guess === secretNumber) {
    alert("Bingo! Correct answer");
} else if (guess + 1 === secretNumber) {
    alert("Close enough to the correct answer");
} else {
    alert("Wrong guess! Try again");
}

// Q8: Divisible by 3

var checkNum = prompt("Enter a number to check if it is divisible by 3");
if (checkNum % 3 === 0) {
    alert(checkNum + " is divisible by 3");
} else {
    alert(checkNum + " is not divisible by 3");
}

// Q9: Even or odd

var evenOddNum = prompt("Enter a number to check even or odd");
if (evenOddNum % 2 === 0) {
    alert(evenOddNum + " is an even number");
} else {
    alert(evenOddNum + " is an odd number");
}

// Q10: Temperature message

var temperature = prompt("Enter today's temperature");
if (temperature > 40) {
    alert("It is too hot outside.");
} else if (temperature > 30) {
    alert("The Weather today is Normal.");
} else if (temperature > 20) {
    alert("Today's Weather is cool.");
} else if (temperature > 10) {
    alert("OMG! Today's weather is so Cool.");
}

// Q11: Calculator using if statements

var firstNum = parseInt(prompt("Enter first number"));
var secondNum = parseInt(prompt("Enter second number"));
var operation = prompt("Enter operation (+, -, *, /, %)");

if (operation === "+") {
    alert("Result: " + (firstNum + secondNum));
} else if (operation === "-") {
    alert("Result: " + (firstNum - secondNum));
} else if (operation === "*") {
    alert("Result: " + (firstNum * secondNum));
} else if (operation === "/") {
    alert("Result: " + (firstNum / secondNum));
} else if (operation === "%") {
    alert("Result: " + (firstNum % secondNum));
} else {
    alert("Invalid operation");
}



// CHAPTER 12 - 13 (If Else & Else If, Testing Set of Conditions)

document.write("<br>Chapter 12 - 13<br><br>");

// Q1: Number, uppercase or lowercase (ASCII codes)

var character = prompt("Enter a single character (number or letter)");
var charCode = character.charCodeAt(0);

if (charCode >= 48 && charCode <= 57) {
    document.write(character + " is a number<br>");
} else if (charCode >= 65 && charCode <= 90) {
    document.write(character + " is an uppercase letter<br>");
} else if (charCode >= 97 && charCode <= 122) {
    document.write(character + " is a lowercase letter<br>");
} else {
    document.write(character + " is not a number or a letter<br>");
}

// Q2: Larger of two integers

var int1 = parseInt(prompt("Enter first integer"));
var int2 = parseInt(prompt("Enter second integer"));

if (int1 > int2) {
    document.write(int1 + " is larger than " + int2 + "<br>");
} else if (int2 > int1) {
    document.write(int2 + " is larger than " + int1 + "<br>");
} else {
    document.write("Both numbers are equal<br>");
}

// Q3: Positive, negative or zero

var userNumber = parseFloat(prompt("Enter a number"));

if (userNumber > 0) {
    document.write(userNumber + " is a positive number<br>");
} else if (userNumber < 0) {
    document.write(userNumber + " is a negative number<br>");
} else {
    document.write("The number is zero<br>");
}

// Q4: Vowel check

var letter = prompt("Enter a single letter").toLowerCase();
var isVowel = letter === "a" || letter === "e" || letter === "i" || letter === "o" || letter === "u";
document.write("Is " + letter + " a vowel? " + isVowel + "<br><br>");

// Q5: Password validation

var correctPassword = "pakistan123";
var userPassword = prompt("Enter your password");

if (userPassword === "" || userPassword === null) {
    alert("Please enter your password");
} else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
} else {
    alert("Incorrect password");
}

// Q6: Fixed if/else (else was inside the if block, braces were wrong)

var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}
document.write("Greeting: " + greeting + "<br>");

// Q7: Greeting by 24 hour time

var time = parseInt(prompt("Enter time in 24 hour format (e.g. 1900 for 7pm)"));

if (time >= 0 && time < 1200) {
    document.write("Good morning!<br><br>");
} else if (time >= 1200 && time < 1700) {
    document.write("Good afternoon!<br><br>");
} else if (time >= 1700 && time < 2100) {
    document.write("Good evening!<br><br>");
} else if (time >= 2100 && time <= 2359) {
    document.write("Good night!<br><br>");
} else {
    document.write("Invalid time<br><br>");
}




// CHAPTER 14 - 16 (Arrays)

document.write("Chapter 14 - 16<br><br>");

// Q1: Empty array, literal notation

var studentNames = [];

// Q2: Empty array, object notation

var studentNamesList = new Array();

// Q3: Strings array

var fruitNames = ["apple", "banana", "mango"];

// Q4: Numbers array

var marksList = [45, 78, 92, 60];

// Q5: Boolean array

var answers = [true, false, true, true];

// Q6: Mixed array

var mixedData = ["Abu Huraira", 18, true, "Lahore"];

// Q7: Education qualifications

var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

document.write("Qualifications:<br><br>");
document.write("1) " + qualifications[0] + "<br>");
document.write("2) " + qualifications[1] + "<br>");
document.write("3) " + qualifications[2] + "<br>");
document.write("4) " + qualifications[3] + "<br>");
document.write("5) " + qualifications[4] + "<br>");
document.write("6) " + qualifications[5] + "<br>");
document.write("7) " + qualifications[6] + "<br>");
document.write("8) " + qualifications[7] + "<br><br>");

// Q8: Student scores and percentages

var students = ["Michael", "John", "Tony"];
var scores = [320, 230, 480];
var marksOutOf = 500;

document.write("Score of " + students[0] + " is " + scores[0] + ". Percentage: " + (scores[0] / marksOutOf) * 100 + "%<br>");
document.write("Score of " + students[1] + " is " + scores[1] + ". Percentage: " + (scores[1] / marksOutOf) * 100 + "%<br>");
document.write("Score of " + students[2] + " is " + scores[2] + ". Percentage: " + (scores[2] / marksOutOf) * 100 + "%<br><br>");

// Q9: Colors array

var colors = ["red", "green", "blue"];
document.write("Colors: " + colors + "<br>");

// a) add to the beginning
var firstColor = prompt("Which color do you want to add to the beginning?");
colors.unshift(firstColor);
document.write("After adding at the beginning: " + colors + "<br>");

// b) add to the end
var lastColor = prompt("Which color do you want to add to the end?");
colors.push(lastColor);
document.write("After adding at the end: " + colors + "<br>");

// c) two more at the beginning
colors.unshift("purple", "orange");
document.write("After adding two more at the beginning: " + colors + "<br>");

// d) delete first color
colors.shift();
document.write("After deleting the first color: " + colors + "<br>");

// e) delete last color
colors.pop();
document.write("After deleting the last color: " + colors + "<br>");

// f) add at user's index
var addIndex = parseInt(prompt("At which index do you want to add a color?"));
var addColorName = prompt("Enter the color name");
colors.splice(addIndex, 0, addColorName);
document.write("After adding " + addColorName + " at index " + addIndex + ": " + colors + "<br>");

// g) delete from user's index
var deleteIndex = parseInt(prompt("At which index do you want to delete color(s)?"));
var deleteCount = parseInt(prompt("How many colors do you want to delete?"));
colors.splice(deleteIndex, deleteCount);
document.write("After deleting " + deleteCount + " color(s) from index " + deleteIndex + ": " + colors + "<br><br>");

// Q10: Sort scores in ascending order

var studentScores = [320, 230, 480, 120];
document.write("Scores of Students : " + studentScores + "<br>");
// a - b so they sort as numbers, plain sort() treats them like text
studentScores.sort(function (a, b) {
    return a - b;
});
document.write("Ordered Scores of Students : " + studentScores + "<br><br>");

// Q11: Copy 3 cities to selectedCities

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = cities.slice(1, 4);
document.write("Cities list:<br>" + cities + "<br><br>");
document.write("Selected cities list:<br>" + selectedCities + "<br><br>");

// Q12: Single string with join

var arr = ["This ", " is ", " my ", " cat"];
document.write("Array:<br>" + arr + "<br><br>");
document.write("String:<br>" + arr.join("") + "<br><br>");

// Q13: FIFO (first in, first out) using push and shift

var devices = [];
devices.push("keyboard");
devices.push("mouse");
devices.push("printer");
devices.push("monitor");

document.write("Devices:<br>" + devices + "<br><br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br>");
document.write("Out:<br>" + devices.shift() + "<br><br>");

// Q14: LIFO (last in, first out) using push and pop

var gadgets = [];
gadgets.push("keyboard");
gadgets.push("mouse");
gadgets.push("printer");
gadgets.push("monitor");

document.write("Devices:<br>" + gadgets + "<br><br>");
document.write("Out:<br>" + gadgets.pop() + "<br>");
document.write("Out:<br>" + gadgets.pop() + "<br>");
document.write("Out:<br>" + gadgets.pop() + "<br>");
document.write("Out:<br>" + gadgets.pop() + "<br><br>");

// Q15: Phone manufacturers dropdown

var phoneBrands = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

document.write("<select>");
document.write("<option>" + phoneBrands[0] + "</option>");
document.write("<option>" + phoneBrands[1] + "</option>");
document.write("<option>" + phoneBrands[2] + "</option>");
document.write("<option>" + phoneBrands[3] + "</option>");
document.write("<option>" + phoneBrands[4] + "</option>");
document.write("<option>" + phoneBrands[5] + "</option>");
document.write("</select><br><br>");




// CHAPTER 17 - 20 (Arrays and Loops)

document.write("Chapter 17 - 20<br><br>");

// Q1: Empty multidimensional array

var emptyMatrix = [[], [], []];

// Q2: Matrix
// 0 1 2 3
// 1 0 1 2
// 2 1 0 1

var matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];

// Q3: Counting 1 to 10

for (var i = 1; i <= 10; i++) {
    document.write(i + "<br>");
}
document.write("<br>");

// Q4: Multiplication table with user input

var tableOf = parseInt(prompt("Enter a number to show its multiplication table"));
var tableLength = parseInt(prompt("Enter length of multiplication table"));

document.write("Multiplication table of " + tableOf + "<br>");
document.write("Length " + tableLength + "<br><br>");
for (var i = 1; i <= tableLength; i++) {
    document.write(tableOf + " x " + i + " = " + tableOf * i + "<br>");
}
document.write("<br>");

// Q5: Fruits array with for loop

var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}
document.write("<br>");
for (var i = 0; i < fruits.length; i++) {
    document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
document.write("<br>");

// Q6: Series

document.write("<b>Counting:</b><br>");
for (var i = 1; i <= 15; i++) {
    document.write(i + ", ");
}

document.write("<br><b>Reverse counting:</b><br>");
for (var i = 10; i >= 1; i--) {
    document.write(i + ", ");
}

document.write("<br><b>Even:</b><br>");
for (var i = 0; i <= 20; i += 2) {
    document.write(i + ", ");
}

document.write("<br><b>Odd:</b><br>");
for (var i = 1; i <= 19; i += 2) {
    document.write(i + ", ");
}

document.write("<br><b>Series:</b><br>");
for (var i = 2; i <= 20; i += 2) {
    document.write(i + "k, ");
}
document.write("<br><br>");

// Q7: Search item in bakery array

var bakeryItems = ["cake", "apple pie", "cookie", "chips", "patties"];
var searchItem = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var itemFound = false;

for (var i = 0; i < bakeryItems.length; i++) {
    if (bakeryItems[i] === searchItem) {
        alert(searchItem + " is available at index " + i + " in our bakery");
        itemFound = true;
        break;
    }
}
if (itemFound === false) {
    alert("We are sorry. " + searchItem + " is not available in our bakery");
}

// Q8: Largest number

var numbersList = [24, 53, 78, 91, 12];
var largest = numbersList[0];

for (var i = 1; i < numbersList.length; i++) {
    if (numbersList[i] > largest) {
        largest = numbersList[i];
    }
}
document.write("Array items: " + numbersList + "<br>");
document.write("The largest number is " + largest + "<br><br>");

// Q9: Smallest number

var smallest = numbersList[0];

for (var i = 1; i < numbersList.length; i++) {
    if (numbersList[i] < smallest) {
        smallest = numbersList[i];
    }
}
document.write("Array items: " + numbersList + "<br>");
document.write("The smallest number is " + smallest + "<br><br>");

// Q10: Multiples of 5 from 1 to 100

document.write("Multiples of 5: ");
for (var i = 5; i <= 100; i += 5) {
    document.write(i + ", ");
}
document.write("<br><br>");




// CHAPTER 21 - 25 (String Methods)

document.write("Chapter 21 - 25<br><br>");

// Q1: First and last name, greet with full name

var userFirstName = prompt("Enter your first name");
var userLastName = prompt("Enter your last name");
var fullName = userFirstName + " " + userLastName;
alert("Hello " + fullName + "! Welcome to our website");

// Q2: Length of favourite phone model

var phoneModel = prompt("Enter your favourite mobile phone model");
document.write("My favourite phone is: " + phoneModel + "<br>");
document.write("Length of string: " + phoneModel.length + "<br><br>");

// Q3: Index of "n" in Pakistani

var word = "Pakistani";
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + word.indexOf("n") + "<br><br>");

// Q4: Last index of "l" in Hello World

var helloText = "Hello World";
document.write("String: " + helloText + "<br>");
document.write("Last index of 'l': " + helloText.lastIndexOf("l") + "<br><br>");

// Q5: Character at 3rd index

document.write("String: " + word + "<br>");
document.write("Character at index 3: " + word.charAt(3) + "<br><br>");

// Q6: Q1 again using concat()

var fullName2 = userFirstName.concat(" ", userLastName);
alert("Hello " + fullName2 + "! Welcome to our website");

// Q7: Replace Hyder with Islam

var cityName = "Hyderabad";
document.write("City: " + cityName + "<br>");
document.write("After replacement: " + cityName.replace("Hyder", "Islam") + "<br><br>");

// Q8: Replace all "and" with "&"

var message2 = "Ali and Sami are best friends. They play cricket and football together.";
document.write(message2.replace(/and/g, "&") + "<br><br>");

// Q9: String "472" to number

var numString = "472";
var realNumber = Number(numString);
document.write("Value: " + numString + "<br>");
document.write("Type: " + typeof numString + "<br>");
document.write("Value: " + realNumber + "<br>");
document.write("Type: " + typeof realNumber + "<br><br>");

// Q10: Upper case

var userInput = prompt("Enter any word");
document.write("User input: " + userInput + "<br>");
document.write("Upper case: " + userInput.toUpperCase() + "<br><br>");

// Q11: Title case

var titleInput = prompt("Enter a word to convert into title case");
var titleCase = titleInput.charAt(0).toUpperCase() + titleInput.slice(1).toLowerCase();
document.write("User input: " + titleInput + "<br>");
document.write("Title case: " + titleCase + "<br><br>");

// Q12: 35.36 to "3536"

var num = 35.36;
var numText = num.toString().replace(".", "");
document.write("Number: " + num + "<br>");
document.write("Result: " + numText + "<br><br>");

// Q13: Username without special symbols (! , . @)

var username2 = prompt("Enter your username");

for (var i = 0; i < username2.length; i++) {
    var code = username2.charCodeAt(i);
    if (code === 33 || code === 44 || code === 46 || code === 64) {
        username2 = prompt("Please enter a valid username");
        break;
    }
}

// Q14: Case insensitive bakery search

var searchItem2 = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
var found2 = false;

for (var i = 0; i < bakeryItems.length; i++) {
    if (bakeryItems[i].toLowerCase() === searchItem2.toLowerCase()) {
        alert(searchItem2 + " is available at index " + i + " in our bakery");
        found2 = true;
        break;
    }
}
if (found2 === false) {
    alert("We are sorry. " + searchItem2 + " is not available in our bakery");
}

// Q15: Password rules
// letters and numbers both, not starting with a number, at least 6 characters

var password = prompt("Enter a password");
var hasLetter = false;
var hasNumber = false;

for (var i = 0; i < password.length; i++) {
    var code = password.charCodeAt(i);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
        hasLetter = true;
    }
    if (code >= 48 && code <= 57) {
        hasNumber = true;
    }
}

var firstCode = password.charCodeAt(0);
document.write("Entered password: " + password + "<br>");

if (firstCode >= 48 && firstCode <= 57) {
    document.write("Password can not begin with a number<br>");
    password = prompt("Please enter a valid password");
} else if (password.length < 6) {
    document.write("Password must be at least 6 characters long<br>");
    password = prompt("Please enter a valid password");
} else if (hasLetter === false || hasNumber === false) {
    document.write("Password must contain letters and numbers<br>");
    password = prompt("Please enter a valid password");
} else {
    document.write("Password accepted<br>");
}
document.write("<br>");

// Q16: Split string into array

var university = "University of Karachi";
var universityLetters = university.split("");

for (var i = 0; i < universityLetters.length; i++) {
    document.write(universityLetters[i] + "<br>");
}
document.write("<br>");

// Q17: Last character of user input

var lastCharInput = prompt("Enter any word");
document.write("User input: " + lastCharInput + "<br>");
document.write("Last character of input: " + lastCharInput.charAt(lastCharInput.length - 1) + "<br><br>");

// Q18: Count "the" in the sentence

var sentence = "The quick brown fox jumps over the lazy dog";
var words = sentence.toLowerCase().split(" ");
var theCount = 0;

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        theCount++;
    }
}
document.write("Text: " + sentence + "<br>");
document.write("There are " + theCount + " occurrence(s) of word 'the'<br><br>");




// CHAPTER 26 - 30 (Math Methods)

document.write("Chapter 26 - 30<br><br>");

// Q1: Round, floor and ceil of a positive number

var positiveNum = parseFloat(prompt("Enter a positive number (e.g. 5.6)"));
document.write("number: " + positiveNum + "<br>");
document.write("round off value: " + Math.round(positiveNum) + "<br>");
document.write("floor value: " + Math.floor(positiveNum) + "<br>");
document.write("ceil value: " + Math.ceil(positiveNum) + "<br><br>");

// Q2: Same for a negative floating number

var negativeNum = parseFloat(prompt("Enter a negative floating point number (e.g. -5.6)"));
document.write("number: " + negativeNum + "<br>");
document.write("round off value: " + Math.round(negativeNum) + "<br>");
document.write("floor value: " + Math.floor(negativeNum) + "<br>");
document.write("ceil value: " + Math.ceil(negativeNum) + "<br><br>");

// Q3: Absolute value

var absNum1 = -4;
var absNum2 = 5;
document.write("The absolute value of " + absNum1 + " is " + Math.abs(absNum1) + "<br>");
document.write("The absolute value of " + absNum2 + " is " + Math.abs(absNum2) + "<br><br>");

// Q4: Dice

var dice = Math.floor(Math.random() * 6) + 1;
document.write("random dice value: " + dice + "<br><br>");

// Q5: Coin toss

var coin = Math.floor(Math.random() * 2);
if (coin === 0) {
    document.write("Random coin value: Heads<br><br>");
} else {
    document.write("Random coin value: Tails<br><br>");
}

// Q6: Random number 1 to 100

var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("random number between 1 and 100: " + randomNum + "<br><br>");

// Q7: Weight parsing (50, 50kgs, 50.2kgs, 50.2kilograms)

var weightInput = prompt("Enter your weight in kilograms");
var weight = parseFloat(weightInput);
document.write("The weight of user is " + weight + " kilograms<br><br>");

// Q8: Secret number game

var secretNum = Math.floor(Math.random() * 10) + 1;
var userGuess = parseInt(prompt("Enter a number between 1 and 10"));

if (userGuess === secretNum) {
    alert("Congratulations! You guessed the secret number " + secretNum);
} else {
    alert("Better luck next time. The secret number was " + secretNum);
}




// CHAPTER 31 - 34 (Date Methods)

document.write("Chapter 31 - 34<br><br>");

// Q1: Current date and time

var now = new Date();
document.write(now + "<br><br>");

// Q2: Current month in words

var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
alert("Current month: " + monthNames[now.getMonth()]);

// Q3: First 3 letters of current day

var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var todayName = dayNames[now.getDay()];
alert("Today is " + todayName.slice(0, 3));

// Q4: Fun day on Saturday or Sunday

if (now.getDay() === 0 || now.getDay() === 6) {
    document.write("It's Fun day<br><br>");
}

// Q5: First fifteen days or last days

if (now.getDate() < 16) {
    document.write("First fifteen days of the month<br><br>");
} else {
    document.write("Last days of the month<br><br>");
}

// Q6: Minutes since midnight, Jan 1, 1970

var msNow = new Date();
var minutesSince1970 = Math.floor(msNow.getTime() / (1000 * 60));
document.write("Current Date: " + msNow + "<br>");
document.write("Elapsed minutes since January 1, 1970: " + minutesSince1970 + "<br><br>");

// Q7: AM or PM

if (now.getHours() < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

// Q8: Last day of the last month of 2020

var laterDate = new Date("December 31, 2020");
document.write("Later date: " + laterDate + "<br><br>");

// Q9: Days passed since 1st Ramadan (June 18, 2015)

var firstRamadan = new Date("June 18, 2015");
var daysPassed = Math.floor((now.getTime() - firstRamadan.getTime()) / (1000 * 60 * 60 * 24));
alert(daysPassed + " days have passed since 1st Ramadan, 2015");

// Q10: Seconds between reference date and beginning of 2015

var start2015 = new Date("January 1, 2015");
var secondsTill2015 = start2015.getTime() / 1000;
document.write("On reference date " + new Date(0) + "<br>");
document.write("and beginning of 2015 " + start2015 + "<br>");
document.write(secondsTill2015 + " seconds have passed<br><br>");

// Q11: One hour ahead

var hourAhead = new Date();
document.write("Current date: " + hourAhead + "<br>");
var currentHour = hourAhead.getHours();
hourAhead.setHours(currentHour + 1);
document.write("1 hour ahead it will be: " + hourAhead + "<br><br>");

// Q12: 100 years back

var yearsBack = new Date();
yearsBack.setFullYear(yearsBack.getFullYear() - 100);
alert("100 years back, it was " + yearsBack);

// Q13: Birth year from age

var userAge = parseInt(prompt("Enter your age"));
var birthYearCalc = now.getFullYear() - userAge;
document.write("Your age is " + userAge + "<br>");
document.write("Your birth year is " + birthYearCalc + "<br><br>");

// Q14: K-Electric bill

var customerName = "Abu Huraira";
var billMonth = monthNames[now.getMonth()];
var units = 410;
var chargesPerUnit = 16;
var lateSurcharge = 350;
var netAmount = units * chargesPerUnit;
var grossAmount = netAmount + lateSurcharge;

document.write("<h3>K-Electric Bill</h3>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Month: " + billMonth + "<br>");
document.write("Number of units: " + units + "<br>");
document.write("Charges per unit: " + chargesPerUnit.toFixed(2) + "<br><br>");
document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
document.write("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2) + "<br><br>");




// CHAPTER 35 - 38 (Functions)

document.write("Chapter 35 - 38<br><br>");

// Q1: Show current date and time

function showDateTime() {
    var currentDate = new Date();
    document.write(currentDate + "<br><br>");
}
showDateTime();

// Q2: Greet with full name

function greetUser(first, last) {
    alert("Hello " + first + " " + last + "!");
}
greetUser(prompt("Enter your first name"), prompt("Enter your last name"));

// Q3: Add two numbers

function addNumbers(x, y) {
    return x + y;
}
var addNum1 = parseFloat(prompt("Enter first number"));
var addNum2 = parseFloat(prompt("Enter second number"));
document.write("Sum of " + addNum1 + " and " + addNum2 + " is " + addNumbers(addNum1, addNum2) + "<br><br>");

// Q4: Calculator

function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else if (operator === "%") {
        return num1 % num2;
    } else {
        return "Invalid operator";
    }
}
document.write("10 * 5 = " + calculator(10, 5, "*") + "<br>");
document.write("10 + 5 = " + calculator(10, 5, "+") + "<br><br>");

// Q5: Square

function square(n) {
    return n * n;
}
document.write("Square of 7 is " + square(7) + "<br><br>");

// Q6: Factorial

function factorial(n) {
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;
}
document.write("Factorial of 5 is " + factorial(5) + "<br><br>");

// Q7: Counting from start to end

function showCounting(start, end) {
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<br><br>");
}
var countStart = parseInt(prompt("Enter start number"));
var countEnd = parseInt(prompt("Enter end number"));
showCounting(countStart, countEnd);

// Q8: Hypotenuse with nested function

function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(n) {
        return n * n;
    }
    return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
}
var triBase = parseFloat(prompt("Enter base of the triangle"));
var triPerp = parseFloat(prompt("Enter perpendicular of the triangle"));
document.write("Hypotenuse is " + calculateHypotenuse(triBase, triPerp) + "<br><br>");

// Q9: Area of rectangle

function rectangleArea(width, height) {
    return width * height;
}
// i) arguments as value
document.write("Area of rectangle (values): " + rectangleArea(10, 5) + "<br>");
// ii) arguments as variables
var rectWidth = 12;
var rectHeight = 8;
document.write("Area of rectangle (variables): " + rectangleArea(rectWidth, rectHeight) + "<br><br>");

// Q10: Palindrome

function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    return str === reversed;
}
document.write("madam is palindrome? " + isPalindrome("madam") + "<br>");
document.write("hello is palindrome? " + isPalindrome("hello") + "<br><br>");

// Q11: First letter of each word in upper case

function capitalizeWords(str) {
    var wordList = str.split(" ");
    for (var i = 0; i < wordList.length; i++) {
        wordList[i] = wordList[i].charAt(0).toUpperCase() + wordList[i].slice(1);
    }
    return wordList.join(" ");
}
document.write(capitalizeWords("the quick brown fox") + "<br><br>");

// Q12: Longest word

function findLongestWord(str) {
    var wordList = str.split(" ");
    var longestWord = wordList[0];
    for (var i = 1; i < wordList.length; i++) {
        if (wordList[i].length > longestWord.length) {
            longestWord = wordList[i];
        }
    }
    return longestWord;
}
document.write("Longest word: " + findLongestWord("Web Development Tutorial") + "<br><br>");

// Q13: Count a letter in a string

function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str.charAt(i) === letter) {
            count++;
        }
    }
    return count;
}
document.write("'o' appears " + countLetter("JSResourceS.com", "o") + " times in JSResourceS.com<br><br>");

// Q14: The Geometrizer with functions

function calcCircumference(r) {
    var circumferenceResult = 2 * Math.PI * r;
    document.write("The circumference is " + circumferenceResult + "<br>");
}

function calcArea(r) {
    var areaResult = Math.PI * r * r;
    document.write("The area is " + areaResult + "<br><br>");
}

calcCircumference(20);
calcArea(20);




// CHAPTER 38 - 42 (Functions, Switch, While & Do-While)

document.write("Chapter 38 - 42<br><br>");

// Q1: power(a, b)

function power(a, b) {
    var result = 1;
    for (var i = 1; i <= b; i++) {
        result = result * a;
    }
    return result;
}
document.write("2 raised to 5 is " + power(2, 5) + "<br><br>");

// Q2: Leap year

function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    } else {
        return false;
    }
}
var checkYear = parseInt(prompt("Enter a year to check leap year"));
if (isLeapYear(checkYear)) {
    document.write(checkYear + " is a leap year<br><br>");
} else {
    document.write(checkYear + " is not a leap year<br><br>");
}

// Q3: Area of triangle using 2 functions

function calcSemiPerimeter(a, b, c) {
    return (a + b + c) / 2;
}

function triangleArea(a, b, c) {
    var s = calcSemiPerimeter(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
document.write("Area of triangle with sides 3, 4 and 5 is " + triangleArea(3, 4, 5) + "<br><br>");

// Q4: Average and percentage from mainFunction

function calcAverage(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function calcPercentage(m1, m2, m3) {
    return ((m1 + m2 + m3) / 300) * 100;
}

function mainFunction(m1, m2, m3) {
    var avg = calcAverage(m1, m2, m3);
    var percent = calcPercentage(m1, m2, m3);
    document.write("Marks: " + m1 + ", " + m2 + ", " + m3 + "<br>");
    document.write("Average: " + avg.toFixed(2) + "<br>");
    document.write("Percentage: " + percent.toFixed(2) + "%<br><br>");
}
mainFunction(78, 85, 90);

// Q5: Custom indexOf (single character)

function customIndexOf(str, ch) {
    for (var i = 0; i < str.length; i++) {
        if (str.charAt(i) === ch) {
            return i;
        }
    }
    return -1;
}
document.write("Index of 'n' in Pakistani: " + customIndexOf("Pakistani", "n") + "<br><br>");

// Q6: Delete vowels from a sentence

function deleteVowels(str) {
    var result = "";
    for (var i = 0; i < str.length; i++) {
        var ch = str.charAt(i).toLowerCase();
        if (ch !== "a" && ch !== "e" && ch !== "i" && ch !== "o" && ch !== "u") {
            result = result + str.charAt(i);
        }
    }
    return result;
}
document.write("Without vowels: " + deleteVowels("I love JavaScript") + "<br><br>");

// Q7: Two vowels in succession using switch

function checkVowel(ch) {
    switch (ch) {
        case "a":
        case "e":
        case "i":
        case "o":
        case "u":
            return true;
        default:
            return false;
    }
}

function countVowelPairs(text) {
    var lowerText = text.toLowerCase();
    var pairs = 0;
    for (var i = 0; i < lowerText.length - 1; i++) {
        if (checkVowel(lowerText.charAt(i)) && checkVowel(lowerText.charAt(i + 1))) {
            pairs++;
        }
    }
    return pairs;
}
var vowelText = "Pleases read this application and give me gratuity";
document.write("Text: " + vowelText + "<br>");
document.write("Vowels in succession: " + countVowelPairs(vowelText) + "<br><br>");

// Q8: Distance in meters, feet, inches and centimeters

function kmToMeters(km) {
    document.write("Distance in meters: " + km * 1000 + "<br>");
}

function kmToFeet(km) {
    document.write("Distance in feet: " + (km * 3280.84).toFixed(2) + "<br>");
}

function kmToInches(km) {
    document.write("Distance in inches: " + (km * 39370.1).toFixed(2) + "<br>");
}

function kmToCentimeters(km) {
    document.write("Distance in centimeters: " + km * 100000 + "<br><br>");
}

var distanceKm = parseFloat(prompt("Enter distance between two cities (in km)"));
document.write("Distance in km: " + distanceKm + "<br>");
kmToMeters(distanceKm);
kmToFeet(distanceKm);
kmToInches(distanceKm);
kmToCentimeters(distanceKm);

// Q9: Overtime pay (Rs. 12 per hour above 40 hours)

var employeeHours = [45, 38, 52, 40, 47];
var emp = 0;

while (emp < employeeHours.length) {
    var overtimePay = 0;
    if (employeeHours[emp] > 40) {
        overtimePay = (employeeHours[emp] - 40) * 12;
    }
    document.write("Employee " + (emp + 1) + " worked " + employeeHours[emp] + " hours, overtime pay: Rs. " + overtimePay.toFixed(2) + "<br>");
    emp++;
}
document.write("<br>");

// Q10: Number of 100, 50 and 10 notes

var withdrawAmount = parseInt(prompt("Enter amount to withdraw (in hundreds, e.g. 1260)"));
var remaining = withdrawAmount;
var hundredNotes = 0;
var fiftyNotes = 0;
var tenNotes = 0;

while (remaining >= 100) {
    hundredNotes++;
    remaining = remaining - 100;
}
while (remaining >= 50) {
    fiftyNotes++;
    remaining = remaining - 50;
}
while (remaining >= 10) {
    tenNotes++;
    remaining = remaining - 10;
}

document.write("Amount: " + withdrawAmount + "<br>");
document.write("You will have " + hundredNotes + " hundred notes, " + fiftyNotes + " fifty notes and " + tenNotes + " ten notes<br>");
