let num1;
let num2;
let operator;

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const OPERATORS = ["+", "-", "*", "/", "="];

const digitButtonContainer = document.querySelector(".digit-buttons");
const operatorButtonContainer = document.querySelector(".operator-buttons");

function renderCalculatorButtons() {
    for (let digit of DIGITS) {
        let button = document.createElement("button");
        button.textContent = digit;
        digitButtonContainer.appendChild(button);
    }

    for (let operator of OPERATORS) {
        let button = document.createElement("button");
        button.textContent = operator;
        operatorButtonContainer.appendChild(button);
    }
}

renderCalculatorButtons();

function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    return num1 / num2;
}

function operate(num1, num2, operator) {
    switch(operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        default:
            return;
    }
}