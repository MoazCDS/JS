let myFriends = ["Moaz", "Max", "Khalid", "Lujina", "Mai", "Jana"]

console.log(myFriends[0]); // "Moaz" Accessing the first element of the array
console.log(myFriends[2]); // "Khalid" Accessing the 2 index element of the
console.log(myFriends[-1]); // "Jana" Accessing the last element of the array
console.log(myFriends[0][1]); // "o" Accessing the 1 index letter of the first element

let myNestedArray = [["Moaz", "Max"], ["Khalid", "Lujina"], ["Mai", "Jana"]];

console.log(myNestedArray[0][1]); // "Max" Accessing the second element of the first array
console.log(myNestedArray[1][0]); // "Khalid" Accessing the first element of the second array
console.log(myNestedArray[2][1]); // "Jana" Accessing the second element of the third array
console.log(myNestedArray[0][0][1]); // "o" Accessing 0 index letter of 0 element of 0 array

// Replace
console.log(myFriends);
myFriends[1] = "Ahmed"; // Replaces "Max" with "Ahmed"
console.log(myFriends);

// check if element is array
let str = "Moaz";
console.log(Array.isArray(myFriends)); // true
console.log(Array.isArray(str)); // false



// Using lenght with arrays
myArray = [1,2,3,4,5];
console.log(myArray.length); // 5

myArray[3] = 8; // Replaces the 4 with 8
console.log(myArray.length); // 5, The length doesn't change when you replace an element

myArray[6] = 10; // Adds a new element at index 6 and leaves index 5 empty as no value assigned
console.log(myArray); // [1, 2, 3, 8, 5, <1 empty item>, 10]
console.log(myArray.length); // 7, The length increases as a new element is added

myArray.length = 3; // Makes the array with the forst 3 elements only
console.log(myArray); // [1, 2, 3]


// Adding elements to the beginning of arrays
let myArray2 = ["Moaz", "Waleed", "Mohamed"];
myArray.unshift("Khalid", "Ali")
console.log(myArray2) // ["Khalid", "Ali", "Moaz", "Waleed", "Mohamed"]

// Removing elements from the beginning of arrays
myArray2.shift() // Removes the first element
console.log(myArray2) // ["Ali", "Moaz", "Waleed", "Mohamed"]

// Adding elements to the end of arrays AND RETURNING THE REMOVED ELEMENT
myArray2.push("Khalid")
console.log(myArray2) // ["Ali", "Moaz", "Waleed", "Mohamed", "Khalid"]

// Removing elements from the end of arrays AND RETURNING THE REMOVED ELEMENT
myArray2.pop() // Removes the last element
console.log(myArray2) // ["Ali", "Moaz", "Waleed", "Mohamed"]


// Sorting arrays
// .sort() method sorts the array alphabetically not by value
let myArray3 = [1,2,5,3,20,"10", 100]
console.log(myArray3.sort()) // [1, "10", 100, 2, 20, 3, 5]

// .reverse() method reverses the array
let myArray4 = [1,2,5,3,20,"10", 100]
console.log(myArray4.reverse()) // [100, "10", 20, 3, 5, 2, 1]


// Splicing arrays
/* Splice () accepts 3 params (start, numOfElementsToRemove, elementsToAdd)
This means if you want to start from 0 index, remove 1 element and add 2 you need to write (0, 1, 2ElementsYouWantToAdd)
This Will start from index 0 and remove 1 element which means it removes the first element and adds the 2 elements you provided */
let myArray5 = ["Moaz", "Waleed", "Mohamed", "Khalid", "Ali"]
myArray5.splice(0, 0, "Ahmed", "Samir") // Adds "Ahmed" and "Samir" to the 0 index of the array not removing any
console.log(myArray5) // ["Ahmed", "Samir", "Moaz", "Waleed", "Mohamed", "Khalid", "Ali"]
myArray5.splice(0, 1, "Mohamed")  // removes the 0 index element (Ahmed) and adds "Mohamed"
console.log(myArray5) // ["Mohamed", "Samir", "Moaz", "Waleed", "Mohamed", "Khalid", "Ali"]



// Concatenating arrays
let myArray6 = ["Moaz", "Waleed"]
let myArray7 = ["Mohamed", "Khalid"]
let myArray8 = ["Ali", "Samir"]
let allNames = myArray6.concat(myArray7, myArray8, "Sarah")

console.log(allNames) // ["Moaz", "Waleed", "Mohamed", "Khalid", "Ali", "Samir", "Sarah"]


// Joining arrays
console.log(allNames.join()) // Moaz,Waleed,Mohamed,Khalid,Ali,Samir,Sarah
console.log(allNames.join(" ")) // "Moaz Waleed Mohamed Khalid Ali Samir Sarah"
console.log(allNames.join("")) // "MoazWaleedMohamedKhalidAliSamirSarah"
console.log(allNames.join(" @ ")) // "Moaz @ Waleed @ Mohamed @ Khalid @ Ali @ Samir @ Sarah"