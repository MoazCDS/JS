console.log(1000000) // 1000000
console.log(1_000_000) // 1000000
console.log(1e6) // 1000000
console.log(10 ** 6) // 1000000
console.log(1_000_000.00) // 1000000
console.log(1_000_000.01) // 1000000.01


// Why use bigInt?
console.log(Number.MAX_SAFE_INTEGER) // 9007199254740991
console.log(Number.MAX_VALUE) // 1.7976931348623157e+308
console.log(Number.MAX_VALUE +138718093472134) // 1.7976931348623157e+308 Returns the max value

// So if you don't use bigInt you will lose the ability to work with large numbers



//  Call methods on numbers
// // toString()
console.log((100).toString()) // "100" This returns the string of the number
console.log(100..toString()) // "100" If you don't want to use () you can use two dots
// If you don't use 2 dots it considers it as a decimal number and doesn't get it's a method
console.log(100.10.toString()) // "100.1" This returns the string of the number
// Numbers can't have 2 decimal points so it considers the second one as a method call

// // toFixed()
console.log((100.11111).toFixed(2)) // "100.11" Returns sting with 2 numbers after the point
console.log((100.11111).toFixed(3)) // "100.11111" Returns sting with 3 numbers after the point

// // parseInt()
console.log(parseInt("100")) // 100 Converts string to integer
// Why not just use Number or unary plus?
console.log(Number("100 Moaz")) // NaN
console.log(+"100 Moaz") // NaN
console.log(parseInt("100 Moaz")) // 100 Converts string to integer and ignores the rest
console.log(parseInt("Moaz 100")) // NaN Fs not smart enough to parse this

// // parseFloat()
console.log(parseFloat("100")) // 100 Converts string to number
// Why not just use parseInt?
console.log(parseFloat("100.5")) // 100.5 Converts string to Float number
console.log(parseInt("100.5")) // 100 Converts string to integer number ignoring the decimals

// // isInt()
console.log(Number.isInteger(100)) // true, The number is an int
console.log(Number.isInteger(100.5)) // false, The number is not an int
console.log(Number.isInteger("100")) // false, The value is not a number

// // isNaN()
console.log(Number.isNaN("Moaz"))
/*
This is Actually tricky. The value of "Moaz" is not a number
This means it should return true
However, It's not that simple
isNaN() doesn't check if the value is not a number
It checks if the value is NaN
So "Moaz" is a string not an NaN in its value
So this one returns false
*/
console.log(Number.isNaN("Moaz" / 20)) // true, "Moaz"/20 will return NaN