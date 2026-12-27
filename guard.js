const hasKey = true;
const isNight = false;
const isBlocked = false;

let canOpen = hasKey && isBlocked === false ? "true" : "false";
console.log (`კარი იღება: ${canOpen}`);
let nightPass = hasKey && isNight ? "true" : "false";
console.log (`ღამის ბილიკი: ${nightPass}`);
let canEnter = hasKey || isNight ? "true" : "false";
console.log (`შედის: ${canEnter}`);
let mustWait = hasKey !== true && isNight !== true ? "true" : "false";
console.log (`ელოდება:  ${mustWait}`);