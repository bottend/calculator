const numberDisplay = document.querySelector(".display");
const clearButton = document.querySelector("#clear");
const backspaceButton = document.querySelector("#backspace");
const digitButtons = document.querySelectorAll(".digit");

clearButton.addEventListener("click", clearDisplay);
backspaceButton.addEventListener("click", handleBackspace);
digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (numberDisplay.textContent === "0") {
            displayValue = button.textContent;
            updateDisplay();
        } else {
            displayValue = displayValue.concat(button.textContent);
            updateDisplay();
        }
    });
});

let displayValue = "0";

let num1;
let num2;
let operator;

function updateDisplay() {
    numberDisplay.textContent = displayValue; 
}

function clearDisplay() {
    displayValue = 0;
    updateDisplay();
}

function handleBackspace() {
    if (numberDisplay.textContent !== "0") {
        displayValue = displayValue.toString().substring(0, displayValue.length - 1);

        if (!displayValue) {
            displayValue = 0;
        }

        updateDisplay();
    }
}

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

updateDisplay();