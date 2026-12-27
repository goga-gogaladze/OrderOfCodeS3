const price = 20;
const count = 3;
const tax = 5;

// Multiplication ran before addition, so only the tax was multiplied by count.
const total = (price + tax) * count;

// Division ran before addition, so only the tax was divided by 2.
const avg = (price + tax) / 2;

const coinsText = "10";

// Because coinsText is a string, + joined the values as text.
const allCoins = Number(coinsText) + count;

// Loose equality allows type conversion. Strict equality checks both value and type.
const isExact = allCoins === 13;

console.log(total, avg, allCoins, isExact);