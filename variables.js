// var
var name = "Moaz";
var name= "Waleed"; // This Overrides the value of the variable from "Moaz" to "Waleed"

console.log(my_var)
var my_var = "Moaz"; // Will Throw A "not defined" error with no declarating message for the error

var aabb = "Moaz"; // The var puts it in the "window" causing prblems on large projects levels


// let
let name2 = "Moaz";
/* Redecliration Will Throw An Error Here */

console.log(my_var2)
let my_var2 = "Moaz"; // Will Throw A delared error "Cannot access 'my_var2' before initialization"

let aabb = "Moaz"; // The let Doesn't put variable in the "window"


// const
const name3 = "Moaz";
/* Redecliration Will Throw An Error Here */

console.log(my_var2)
const my_var3 = "Moaz"; // Will Throw A delared error "Cannot access 'my_var2' before initialization"

const aabb = "Moaz"; // The const Doesn't put variable in the "window"



/* 
Redeclaration:
- var: Allowed
- let: Not Allowed
- const: Not Allowed

Preusing:
var: not defined
let: Detailed error
const: Detailed error

Putting Variable In The Window:
- var: Yes
- let: No
- const: No
*/



// Correct  Declaration Way
// // camelCase
var moaz_walled = "Moaz"; // not the best practice but works
var MoazWaleed = "Moaz"; // not the best practice but works
var moazWaleed = "Moaz"; // Best Practice

/* 
Any special Char but the $ sign is not allowed in the variable at all 
number are not allowed at the start of the variable name but allowed in the middle or end
dash (-) is not allowed anywhere in the variable name
underscore (_) is allowed anywhere in the variable name
*/


// From Your HTML Page You Can Append An ID To An Element And Treat It As A Var In JS File
console.log(id_var) // This is an ID of an element I have in the HTML file



// JS Formatting
var name = "Moaz";
var age = 16;
// // First Way (concatenation)
console.log("My name is " + name + " and I am " + age + " years old");
// Concatinating a number to a string is allowed in js unlike python

// // Second Way (backticks)
console.log(`My name is ${name} and I am ${age} years old`);
/*
Using this way you can put " ' without escaping or concatination
Using this way you can breack the line by just pressing enter no need to use \n
*/