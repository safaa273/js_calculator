let currentInput = "";
let previousInput = "";
let currentOperation = "";

const display = document.getElementById("display");

function updateDisplay() {
    display.value = previousInput + " " + currentOperation + " " + currentInput;
}

function appendNumber(number) {
    currentInput += number;
    updateDisplay();
}

function appendOperation(operation) {

    if (currentInput === "") return;

    if (previousInput !== "") {
        calculate();
    }

    previousInput = currentInput;
    currentInput = "";
    currentOperation = operation;

    updateDisplay();
}

function calculate() {

    if (previousInput === "" || currentInput === "") return;

    let prev = Number(previousInput);
    let current = Number(currentInput);
    let result;

    switch (currentOperation) {
        case "+":
            result = prev + current;
            break;

        case "-":
            result = prev - current;
            break;

        case "*":
            result = prev * current;
            break;

        case "/":
            if (current === 0) {
                alert("Je kunt niet delen door 0.");
                return;
            }
            result = prev / current;
            break;
    }

    currentInput = result.toString();
    previousInput = "";
    currentOperation = "";

    display.value = currentInput;
}

function clearDisplay() {
    currentInput = "";
    previousInput = "";
    currentOperation = "";
    display.value = "";
}