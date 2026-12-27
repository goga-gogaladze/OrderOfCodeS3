const groupSize = 7;
const pricePerPerson = 10;

// Number(true) returns 1 and Number(false) returns 0. Multiplying by 10 gives a 10% or 0% discount.
const discountPercent = Number(groupSize > 5) * 10;
const initialPrice = groupSize * pricePerPerson;
const discountedPrice = initialPrice - (initialPrice * discountPercent / 100);

console.log(`Group: ${groupSize} people`);
console.log(`Discount: ${discountPercent}%`);
console.log(`Fee before discount: ${initialPrice}`);
console.log(`Fee after discount: ${discountedPrice}`);