const a = "8";
const b = 2;

// Prediction: The string "eighty-two", because + joins the digits as text.
console.log(a + b);

// Prediction: The number six, because subtraction converts a to a number.
console.log(a - b);

// Prediction: The number ten, because a is converted to a number before addition.
console.log(Number(a) + b);

// Prediction: The string "twenty-eight", because b is converted to text and a is appended to it.
console.log(String(b) + a);

// Prediction: The number three, because reading the integer stops at the decimal point.
console.log(parseInt("3.99"));

// All predictions were correct.