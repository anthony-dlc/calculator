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

const bigDisplay = document.querySelector(".big-operation");
const smallDisplay = document.querySelector(".small-operation");
const btnNumbers = document.querySelectorAll(".numbers");
const operatorsBtn = document.querySelectorAll(".operators-btn");
const totalBtn = document.querySelector(".total-btn");
const pointBtn = document.querySelector(".point-btn");
const clearBtn = document.querySelector(".clear-btn");
const backBtn = document.querySelector(".back-btn");

let firstNumber = [];
let secondNumber = [];
let operator = null;
let result = null;

for (const num of btnNumbers) {
  num.addEventListener("click", () => {
    if (result !== null) {
      cleanVariables();
      firstNumber.push(num.value);
      result = null;
      displayOperation();
      return;
    }
    if (operator !== null) {
      secondNumber.push(num.value);
      displayOperation();
      verifyLength(secondNumber);
      return;
    }
    if (operator === null) {
      firstNumber.push(num.value);
      displayOperation();
      verifyLength(firstNumber);
    }
  });
}

for (const op of operatorsBtn) {
  op.addEventListener("click", () => {
    if (operator !== null && secondNumber.length !== 0) {
      getResult();
      const arrResult = String(result).split("");
      result = null;
      cleanVariables();
      firstNumber = arrResult;
      operator = op.value;
    }
    if (firstNumber.length !== 0) {
      operator = op.value;
      displayOperation();
      console.log(operator);
    }
  });
}

totalBtn.addEventListener("click", () => {
  if (secondNumber.length !== 0) {
    getResult();
  }
});

clearBtn.addEventListener("click", () => {
  cleanVariables();
  result = null;
  displayInitialStatus();
});

pointBtn.addEventListener("click", () => {
  if (operator === null && !firstNumber.includes(".")) {
    firstNumber.push(".");
    displayOperation();
    return;
  }
  if (!secondNumber.includes(".")) {
    secondNumber.push(".");
    displayOperation();
    return;
  }
});

backBtn.addEventListener("click", () => {
  if (result !== null) {
    cleanVariables();
    result = null;
    displayInitialStatus();
    return;
  }
  if (operator === null && firstNumber.length !== 0) {
    firstNumber.pop();
    displayOperation();
    return;
  }
  if (operator !== null) {
    secondNumber.pop();
    displayOperation();
    return;
  }
});

function displayOperation() {
  if (operator === null) {
    smallDisplay.textContent = firstNumber.join("");
    bigDisplay.textContent = firstNumber.join("");
    return;
  }
  if (operator !== null && secondNumber.length === 0) {
    smallDisplay.textContent = `${firstNumber.join("")} ${operator}`;
    bigDisplay.textContent = `${firstNumber.join("")}`;
    return;
  }
  smallDisplay.textContent = `${firstNumber.join("")} ${operator} ${secondNumber.join("")}`;
  bigDisplay.textContent = `${secondNumber.join("")}`;
}

function getResult() {
  const firstN = +firstNumber.join("");
  const secondN = +secondNumber.join("");
  result = operate(operator, firstN, secondN);
  if (String(result).includes(".")) {
    result = result.toFixed(1);
    bigDisplay.textContent = result;
    verifyLength(String(result));
    return;
  }
  bigDisplay.textContent = result;
  verifyLength(String(result));
  return;
}

function cleanVariables() {
  firstNumber.length = 0;
  secondNumber.length = 0;
  operator = null;
}

function displayInitialStatus() {
  smallDisplay.textContent = 0;
  bigDisplay.textContent = 0;
}

function verifyLength(el) {
  if (el.length > 9) {
    smallDisplay.textContent = "";
    bigDisplay.textContent = "Too Long";
    cleanVariables();
    result = null;
  }
}

displayInitialStatus();
