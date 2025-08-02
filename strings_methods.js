/* All The Following Methods Are Chainable */

let my_str = "Moaz";


// JS is a zero-based index language, so the first character is at index 0
console.log(my_str[0]); // "M"
console.log(my_str[1]); // "o"
// You can also use charAt() to get a character at a specific index
console.log(my_str.charAt(0)); // "M"


// length
console.log(my_str.length); // 4
// If you want to access the last character, you can use [my_str.length - 1]
console.log(my_str[my_str.length - 1]); // "z"
/*
If you don't put the -1 it'll return undefined cuz JS is zero-based index language
You can also use [-1] to access the last character in modern JS
*/
console.log(my_str[-1]); // "z"


// trim()
// This removes whitespace from both ends of the string
let nonTrimmed_str = "  Hello World!  ";

console.log(length(nonTrimmed_str)); // 14 As spaces are counted as characters
console.log(nonTrimmed_str.trim()); // "Hello World!"
console.log(length(nonTrimmed_str.trim())); // 10


// toUpperCase() toLowerCase()
// This converts the string to uppercase or lowercase
let my_str2 = "Hello World!";
console.log(my_str2.toUpperCase()); // "HELLO WORLD!"
console.log(my_str2.toLowerCase()); // "hello world!"



// indexOf() lastIndexOf()
// This returns the index of the first or the last matching character
let my_str3 = "Moaz Waleed Moaz";

console.log(my_str3.indexOf("o")); // 1 Start from the right side and returns the first match
console.log(my_str3.lastIndexOf("o")); // 14 Start from the left side and returns the last match


// slice()
// This extracts a part of the string and returns it as a new string
let my_str4 = "Moaz Waleed Mohamed";
console.log(my_str4.slice(0, 4)); // "Moaz" starts from 0 and ends at 4 not including the 4
console.log(my_str4.slice(5, 11)); // "Waleed" starts from 5 and ends at 11 not including the 11
console.log(my_str4.slice(12)); // "Mohamed" starts from 12 and goes to end as no end defined
// Sliceing from end
console.log(my_str4.slice(-7)); // "Mohamed" Counts from the end starting from number 1
/* When counting from the end, The value of indexes is 1 not 0 as it is from the start
Slicing from end also doesn't include the end index
*/


// repeat()
let my_str5 = "Moaz";
console.log(my_str5.repeat(3)); // "MoazMoazMoaz" Repeats the string 3 times


// split()
let my_str6 = "Moaz Waleed Mohamed";
/* Splits the string to an array according to what seperatpr you specify
If left empty it will return the whole string as a single element array 
If got only "" it splits every single element as an arry element even spaces 
The limit defines the number of slices it'll return */
console.log(my_str6.split()); // ["Moaz Waleed Mohamed"]
console.log(my_str6.split("")); // ["M", "o", "a", "z", " ", "W", "a", "l", "e", "e", "d", " ", "M", "o", "h", "a", "m", "e", "d"]
console.log(my_str6.split(" ")); // ["Moaz", "Waleed", "Mohamed"]
console.log(my_str6.split(" ", 2)); // ["Moaz", "Waleed"] Limits the number of slices to 2


// substring()
let my_str7 = "Moaz Waleed Mohamed";

console.log(my_str7.substring(0, 4)); // "Moaz" starts from 0 and ends at 4 not including the 4
console.log(my_str7.substring(4, 0)); // "Moaz" Swaps the values if start is greater than end
console.log(my_str7.substring(-10)); // "Moaz Waleed Mohamed" Starts from 0 if negative



// substr() Not Recommended
// Extracts from the string from the start value you put and get number of characters you put
let my_str8 = "Moaz Waleed";

console.log(my_str8.substr(0, 4)); // "Moaz" starts from 0 and gets 4 characters


// includes()
// Checks if the string includes the value you put and returns true or false
let my_str9 = "Moaz Waleed Mohamed";

console.log(my_str9.includes("Waleed")); // true
console.log(my_str9.includes("waleed")); // false Case sensitive
console.log(my_str9.includes("Waleed", 6)); // false Starts checking from index 6


// startsWith()
// Checks if the string starts with the value you put and returns true or false
let my_str10 = "Moaz Waleed Mohamed";

console.log(my_str10.startsWith("Moaz")); // true
console.log(my_str10.startsWith("Waleed")); // false

// endsWith()
/* Checks if the string ends with the value you put and returns true or false
You can specify a lenght that it'll search in.
So if you put 4 in the length it will see if the first 4 elements as it searchs by LENGHT not index end with the char you provided */
console.log(my_str10.endsWith("Mohamed")); // true
console.log(my_str10.endsWith("Waleed")); // false
console.log(my_str10.endsWith("Moaz", 4)); // true the first 4 characters end with "Moaz"