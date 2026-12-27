const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// Prediction: "Not adult", because the age is below 18. Confirmed: it printed "Not adult".
let isAdult = age >= 18 ? "Adult" : "Not adult";
console.log (`Adult status: ${isAdult}`);

// Prediction: No discount, because the member is under 18. Confirmed: it printed "Discount not granted".
let canDiscount = age >= 18 && isMember ? "Discount granted" : "Discount not granted";
console.log (`Discount status: ${canDiscount}`);

// Prediction: Free entry, because the person is under 18. Confirmed: it printed "You can enter for free".
let freeEntry = age < 18 || isMember ? "You can enter for free" : "Please purchase a ticket";
console.log (`Entry status: ${freeEntry}`);

// Prediction: 7 × 3 gives 21. Confirmed: it printed 21.
let itemsFee = (baseFee * itemCount);
console.log (`Items fee: ${itemsFee}`);

// Prediction: 3 items will remain after making bundles of 4. Confirmed: it printed 3.
let leftOver = (itemCount % bundleSize);
console.log (`Leftover items: ${leftOver}`);

// Prediction: There will be 1 full bundle. Confirmed: it printed 1.
let fullBundles = (itemCount - leftOver) / bundleSize;
console.log (`Full bundles: ${fullBundles}`);

// Prediction: The total fee will be 31. Confirmed: it printed 31.
let totalFee = (entryFee + itemsFee);
console.log (`Total fee: ${totalFee}`);

// Prediction: The item count is odd. Confirmed: it printed "Item count is odd".
let isEvenCount = itemCount % 2 === 0 ? "Item count is Even" : "Item count is odd";
console.log (`Even or odd: ${isEvenCount}`);

// Prediction: The string "255", because + appends 5 to the string "25". Confirmed: the result was "255".
let coinsText2 = coinsText + 5;
// Prediction: The number 30, because Number converts "25" to a number before addition. Confirmed: the result was 30.
let coinsText3 = Number(coinsText) + 5;
console.log (`coinsText + 5: ${coinsText2} | Number(coinsText) + 5: ${coinsText3}`);

// Prediction: String converts the number 7 to the string "7". Confirmed: the result was "7".
let itemCount2 = String(itemCount);
console.log (`String(itemCount): ${itemCount2}`);

// Prediction: parseInt stops at the decimal point and returns 12. Confirmed: it printed 12.
console.log (`parseInt("12.9"): ${parseInt("12.9")}`);