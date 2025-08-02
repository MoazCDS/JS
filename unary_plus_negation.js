// Unary Plus
console.log(+100) // 100
console.log(+"15.5") // 15.5
console.log(+"100") // 100
console.log(+true) // 1
console.log(+false) // 0
console.log(+null) // 0
console.log(+undefined) // NaN
console.log(+"moaz") // NaN

// Unary Negation
console.log(-100) // -100
console.log(-"100") // -100
console.log(-"15.5") // -15.5
console.log(-true) // -1
console.log(-false) // -0
console.log(-null) // -0
console.log(-undefined) // NaN
console.log(-"moaz") // NaN



// As we knew before, concatination of a number with a str is allowed in JS and returns a str
let num = 10;
let str = "20";
console.log(num + str) // "1020"

// But we can use the unary plus or negation to convert the str to a number before concatination
console.log(num + +str) // 30
// We can also use the Number() function to convert the str to a number
console.log(num + Number(str)) // 30


// If you use the - opperator between a number and a str that can be a number it will work
console.log(num - str) // -10
// But if the str is not a number it will return NaN
console.log(num - "moaz") // NaN