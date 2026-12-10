const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};

let firstNumber = 0;
let secondNumber = 0;
let operator;

const operate = (op, number1, number2) => {
  if (op === "+") return add(number1, number2);
  if (op === "-") return subtract(number1, number2);
  if (op === "x") return multiply(number1, number2);
  if (op === "/") return divide(number1, number2);
};
