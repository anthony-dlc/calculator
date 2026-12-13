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
const operate = (op, number1, number2) => {
  if (op === "+") return add(number1, number2);
  if (op === "-") return subtract(number1, number2);
  if (op === "x") return multiply(number1, number2);
  if (op === "/") return divide(number1, number2);
};
const bigOperation = document.querySelector(".big-operation");
const smallDisplay = document.querySelector(".small-operation");
const btnNumbers = document.querySelectorAll(".numbers");
const operatorsBtn = document.querySelectorAll(".operators-btn");

let firstNumber = [];
let secondNumber = [];
let operator;
let result;

for (const num of btnNumbers) {
  num.addEventListener("click", () => {
    if (operator === undefined) {
      firstNumber.push(num.value);
      showOperation();
      return;
    }
    secondNumber.push(num.value);
    showOperation();
    return;
  });
}

for (const op of operatorsBtn) {
  op.addEventListener("click", () => {
    if (firstNumber.length !== 0 && operator === undefined) {
      console.log(op.value);
      operator = op.value;
      bigOperation.textContent = operator;
      smallDisplay.textContent = `${+firstNumber.join("")} ${operator}`;
    }
  });
}

function showOperation() {
  if (operator === undefined) {
    smallDisplay.textContent = +firstNumber.join("");
    bigOperation.textContent = +firstNumber.join("");
    return;
  }
  smallDisplay.textContent = `${+firstNumber.join("")} ${operator} ${+secondNumber.join("")}`;
  bigOperation.textContent = `${+secondNumber.join("")}`;
  return;
}

showOperation();
