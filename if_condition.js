let price = 100;
discount = false
let discountAmount = 30;
let country = "Moritania";

if (discount) {
    price -= discountAmount;
} else if (country === "Egypt" || country === "KSA") {
    price -= discountAmount / 2;
} else {
    price *= 1.1
}

console.log(Math.round(price));