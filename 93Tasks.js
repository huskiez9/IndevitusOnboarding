/**
 * Task 1: Variables and Data Types
• Declare three variables named firstName, lastName, and age.
• Assign your first name, last name, and age to these variables,
respectively.
• Create a variable called isStudent and assign it a boolean value
representing whether you are currently a student or not.
• Log the values of these variables to the console using console.log().
Task 2: Operators and Expressions
• Create a variable called birthYear and assign it your birth year.
• Calculate your current age using the new Date().getFullYear() method
and the birthYear variable.
• Store the result in a variable called currentAge.
• Create a variable called isAdult and use a comparison operator to check
if your currentAge is greater than or equal to 18.
• Assign the result to isAdult.
• Log the currentAge and isAdult variables to the console.
Task 3: Control Flow
• Write an if statement to check if you are a student. If you are a student, log
"You are a student." to the console; otherwise, log "You are not a student."
• Create a loop (either for or while) that prints numbers from 1 to 5 to the
console.
• Write a switch statement that checks the value of currentAge.
• Log different messages based on whether the age is below 13, between
13 and 19 (inclusive), or 20 or older.
 */


let firstName = 'Hamza';
let lastName = 'Pandzo';
let age = 18;
let isStudent = true;
let birthYear = 2008;
let currentAge = new Date().getFullYear() - birthYear;
let isAdult = currentAge >= 18;

console.log(firstName, lastName, age, isStudent);
console.log(currentAge, isAdult)

if (isStudent) {
    console.log("You are a student.");
} else if (!isStudent) {
    console.log("You are not a student.");
}

for (let i = 1; i < 6; i++) {
    console.log(i);
}

switch (true) {
    case currentAge < 13:
        console.log("You are too young");
        break;
    case currentAge >= 13 && currentAge <= 19:
        console.log("Your age is appropriate");
        break;
    case currentAge >= 20:
        console.log("You are too old");
        break;
}

/**
 * Day 2 – Functions
Functions: Declaration, parameters, return values.
Understanding scope and closures.
Useful links:
• https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions
• https://www.w3schools.com/js/js_functions.asp
Task 1: Function Declaration and Parameters
• Declare a function named greet that takes a parameter name.
• Inside the function, log a greeting message to the console, using the
provided name. For example, if the name is "John," the function should log
"Hello, John!".
• Call the greet function with your name as an argument and observe the
output.
Task 2: Return Values
• Declare a function named calculateSum that takes two parameters (num1
and num2).
• Inside the function, calculate the sum of these two numbers and return the
result.
• Call the calculateSum function with two numbers of your choice and log
the result to the console.

Task 3: Scope and Closures
• Declare a variable named globalVar outside of any function.
• Log the value of globalVar to the console.
• Declare a function named localFunction that declares a variable named
localVar inside it. Log the value of localVar to the console.
• Attempt to log the value of localVar outside of the localFunction.
• Observe and note any error messages.
• Declare a function named closureFunction that returns a function.
• The returned function should log a message that includes both globalVar
and a parameter called innerVar.
• Call closureFunction and store the returned function in a variable.
• Call the stored function with a value for innerVar and observe the output,
noting how it has access to both globalVar and innerVar.
 */

function greet(name) {
    console.log(`Greeting ${name}!`);
}
greet("Hamza");

function calculateSum(num1, num2) {
    let num3 = num1 + num2;
    console.log(num3);
}
calculateSum(2, 3);

let globalVar = "Hello World";
console.log(globalVar);

function localFunction() {
    let localVar = "Hello World too";

    if (true) {
        var Var2 = "test";
    }
    console.log(localVar);
    console.log(Var2);
}

localFunction();
// console.log(localVar);

// Error observed: ReferenceError: localVar is not defined

function closureFunction() {
    return function(innerVar) {
        console.log(`This message includes both ${innerVar} and ${globalVar} and has access to them.`);
    }

}
let storedFunction = closureFunction();
storedFunction("Hello there");

/**
 * Day 3 – Arrays and objects
Working with arrays: Methods and iteration.
Introduction to objects: Properties and methods.
Introduction to JSON.
Useful links:
• Global objects in JS: https://developer.mozilla.org/en-
US/docs/Web/JavaScript/Reference/Global_Objects/Array
• Object manipulation: https://developer.mozilla.org/en-
US/docs/Web/JavaScript/Guide/Working_with_Objects
• Arrays: https://www.w3schools.com/js/js_arrays.asp
• Objects: https://www.w3schools.com/js/js_objects.asp
Task 1: Working with Arrays
• Create an array called fruits containing the names of three fruits (e.g.,
"apple", "orange", "banana").
• Add a new fruit to the end of the fruit array.
• Remove the last fruit from the fruits array.
• Use a loop (either for or while) to log each fruit in the fruits array to the
console.
Task 2: Introduction to Objects
• Create an object called a person with properties for name, age, and
occupation.
• Assign values to these properties based on a fictional person.
• Log the entire person object to the console.
• Access and log the name property of the person object.
• Add a new property called hobbies to the person object, which should be
an array of three hobbies.
• Log the person object again after adding the hobbies property.
Task 3: Introduction to JSON
• Convert the person object into a JSON string using JSON.stringify().
• Log the resulting string to the console.
• Create a variable called jsonString and assign it a JSON-formatted string
representing a book with properties like title, author, and year.
• Use JSON.parse() to convert the JSONString back into a JavaScript
object. Log the resulting object to the console.
Task 4: Managing a Shopping List
• Array Initialization: Create an array named shoppingList containing at
least 5 items (strings) that you need to buy at the store.
• Filtering the List: Use the filter method to create a new array called
urgentItems that includes only the items from the shoppingList that are
considered urgent (you can define the urgency criteria, e.g., items to buy
today).
• Mapping the List: Use the map method to create a new array called
formattedList that contains strings in the format "Buy: [item]" for each item
in the original shoppingList.
• Finding an Item: Use the find method to find and log to the console the
first item in the shoppingList that includes the word "bread".
• Reducing the List: Use the reduce method to calculate the total number
of characters in all the items of the shoppingList. Log the total to the
console.
• Splicing an Item: Use the splice method to remove the last item from the
shoppingList. Log the modified shoppingList to the console.
 */

let fruits = ["apple", "orange", "banana"];
fruits.push("tomato");
fruits.pop();
for (let fruit of fruits) {
    console.log(fruit);
}
let person = {
    name: "Huan",
    age: "18", 
    occupation: "Programmer"
};
console.log(person);
console.log(Object.keys(person.name));


