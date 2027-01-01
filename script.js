const numberDisplay = document.querySelector(".display");
const clearButton = document.querySelector("#clear");
const backspaceButton = document.querySelector("#backspace");
const digitButtons = document.querySelectorAll(".digit");
const operatorButtons = document.querySelectorAll(".operator");
const calculateButton = document.querySelector("#calculate");
const decimalButton = document.querySelector("#decimal");

clearButton.addEventListener("click", clearValues);
backspaceButton.addEventListener("click", handleBackspace);
digitButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (numberDisplay.textContent === "0" || 
            calculator.lastClickedType === "operator" || 
            calculator.lastClickedType === "calculate")
        {
            calculator.displayValue = button.textContent;
            updateDisplay();
        } else {
            calculator.displayValue = calculator.displayValue.concat(button.textContent);
            updateDisplay();
        }

        calculator.lastClickedType = "digit";
    });
});
operatorButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (calculator.lastClickedType === "operator") {
            return;
        }

        calculator.lastClickedType = "operator";

        if (calculator.operator !== null) {
            handleCalculation();
        }

        calculator.num1 = calculator.displayValue * 1;
        calculator.operator = button.textContent;

        operatorButtons.forEach((button) => {
            styleActiveOperator(button);
        });
    });
});
calculateButton.addEventListener("click", () => {
    if (calculator.lastClickedType === "calculate") {
        return;
    } else if (calculator.num1 === null || !calculator.operator) {
        return;
    } else if (calculator.lastClickedType === "operator") {
        return;
    }

    handleCalculation();
    calculator.operator = null;
    calculator.lastClickedType = "calculate";

    operatorButtons.forEach((button) => {
        styleActiveOperator(button);
    });
});
decimalButton.addEventListener("click", () => {
    if (calculator.displayValue.includes(".")) {
        return;
    } else {
        calculator.displayValue = calculator.displayValue.concat(decimalButton.textContent);
        updateDisplay();
    }
});

function handleCalculation() {
    calculator.num2 = calculator.displayValue * 1;
    let result = operate(calculator.num1, calculator.num2, calculator.operator);
    calculator.displayValue = result.toString();
    updateDisplay();
}

const calculator = {
    num1: null,
    num2: null,
    operator: null,
    displayValue: "0",
    lastClickedType: null,
}

function updateDisplay() {
    numberDisplay.textContent = calculator.displayValue;
}

function clearValues() {
    calculator.num1 = null;
    calculator.num2 = null;
    calculator.operator = null;
    calculator.displayValue = "0";
    calculator.lastClickedType = null;
    updateDisplay();
}

function handleBackspace() {
    if (numberDisplay.textContent !== "0") {
        calculator.displayValue = calculator.displayValue.substring(0, calculator.displayValue.length - 1);

        if (!calculator.displayValue) {
            calculator.displayValue = 0;
        }

        updateDisplay();
    }
}

function styleActiveOperator(button) {
    if (calculator.operator === button.textContent) {
        button.classList.add("active-operator");
    } else {
        button.classList.remove("active-operator");
    }

    return;
}

function roundNumber(num) {
    let maxDecimalAmount = 10;

    if (num.toString().includes(".")) {
        let numString = num.toString().split(".")
        if (numString[1].length > maxDecimalAmount) {
            return num.toFixed(maxDecimalAmount);
        } else {
            return num;
        }
    } else {
        return num;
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
    if (num1 === 0 && operator === "/") {
        return 0;
    } else if (num2 === 0 && operator === "/") {
        alert("Division by zero is not allowed. What do you think you're doing?");
        clearValues();
        return 0;
    }

    let result;

    switch(operator) {
        case "+":
            result = add(num1, num2);
            break;
        case "-":
            result = subtract(num1, num2);
            break;
        case "*":
            result = multiply(num1, num2);
            break;
        case "/":
            result = divide(num1, num2);
            break;
        default:
            return;
    }

    return roundNumber(result);
}

updateDisplay();