const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let secondNumber = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            clearAll();
        } 
        else if (value === "=") {
            calculate();
        } 
        else if (["+", "-", "*", "/"].includes(value)) {
            chooseOperator(value);
        } 
        else {
            appendNumber(value);
        }
    });
});

function appendNumber(num) {
    if (operator === "") {
        firstNumber += num;
        display.value = firstNumber;
    } else {
        secondNumber += num;
        display.value = secondNumber;
    }
}

function chooseOperator(op) {
    if (firstNumber === "") return;
    operator = op;
}

function calculate() {
    let result;

    const num1 = parseFloat(firstNumber);
    const num2 = parseFloat(secondNumber);

    if (isNaN(num1) || isNaN(num2)) return;

    switch (operator) {
        case "+":
            result = num1 + num2;
            break;
        case "-":
            result = num1 - num2;
            break;
        case "*":
            result = num1 * num2;
            break;
        case "/":
            result = num2 === 0 ? "Error" : num1 / num2;
            break;
        default:
            return;
    }

    display.value = result;

    // Reset for next calculation
    firstNumber = result.toString();
    operator = "";
    secondNumber = "";
}

function clearAll() {
    firstNumber = "";
    operator = "";
    secondNumber = "";
    display.value = "";
}