const visitorName = "ნინო";
const age = 16;
const itemCount = 9;
const baseFee = 4;
const entryFee = 10;
const coinsText = "50";

let itemsFee = itemCount * baseFee;
let total = itemsFee + entryFee;
let paid = Number(coinsText);
let change = paid - total;
let canPay = paid >= total ? "true" : "false"

console.log (`    ==== ქვითარი ====
    სტუმარი: ${visitorName} (${age})
    ნივთები: ${itemCount} x ${baseFee} = ${itemsFee}
    სულ: ${total}
    გადაიხადა: ${paid}
    ხურდა: ${change}`)