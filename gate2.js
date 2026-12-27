const age = 17;
const isMember = true;
const itemCount = 7;
const baseFee = 3;
const entryFee = 10;
const bundleSize = 4;
const coinsText = "25";

// Prediction: false, because the age is below 18. Confirmed.
let isAdult = age >= 18;
console.log (`Adult status: ${isAdult}`);

// Prediction: false, because the member is under 18. Confirmed.
let canDiscount = isAdult && isMember;
console.log (`Discount status: ${canDiscount}`);

// Prediction: true, because the person is under 18. Confirmed.
let freeEntry = !isAdult || isMember;
console.log (`Entry status: ${freeEntry}`);

// Prediction: 7 × 3 gives 21. Confirmed.
let itemsFee = (baseFee * itemCount);
console.log (`Items fee: ${itemsFee}`);

// Prediction: 3 items will remain after making bundles of 4. Confirmed.
let leftover = (itemCount % bundleSize);
console.log (`Leftover items: ${leftover}`);

// Prediction: There will be 1 full bundle. Confirmed.
let fullBundles = (itemCount - leftover) / bundleSize;
console.log (`Full bundles: ${fullBundles}`);

// Prediction: The total fee will be 31. Confirmed.
let totalFee = (entryFee + itemsFee);
console.log (`Total fee: ${totalFee}`);

// Prediction: false, because the item count is odd. Confirmed.
let isEvenCount = itemCount % 2 === 0;
console.log (`Is the item count even: ${isEvenCount}`);

// Prediction: The string "255", because + appends 5 to the string "25". Confirmed.
let coinsText2 = coinsText + 5;
// Prediction: The number 30, because Number converts "25" to a number before addition. Confirmed.
let coinsText3 = Number(coinsText) + 5;
console.log (`coinsText + 5: ${coinsText2} | Number(coinsText) + 5: ${coinsText3}`);