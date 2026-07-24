// ===== Grab elements from the DOM =====
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

// ===== State variables =====
let currentInput = "0";     // what's currently being typed
let previousInput = "";     // the number before the operator
let operator = null;        // the chosen operator (+, -, *, /)
let expressionText = "";    // the small text shown above the result

// Map our operator symbols to the ones shown on screen
const operatorSymbols = {
    add: "+",
    subtract: "−",
    multiply: "×",
    divide: "÷"
};

// ===== Update what's shown on screen =====
function updateDisplay() {
    resultEl.textContent = currentInput;
    expressionEl.textContent = expressionText;
}

// ===== Handle number button clicks =====
function inputNumber(num) {
    // Don't allow more than one decimal point
    if (num === "." && currentInput.includes(".")) return;

    // Replace the initial "0" instead of appending to it
    if (currentInput === "0" && num !== ".") {
        currentInput = num;
    } else {
        currentInput += num;
    }
    updateDisplay();
}

// ===== Handle operator button clicks =====
function inputOperator(action) {
    // If an operator was already chosen and user picks another,
    // calculate the result first (so 5 + 3 + becomes 8, ready for next number)
    if (operator && previousInput !== "") {
        calculate();
    }

    previousInput = currentInput;
    operator = action;
    expressionText = previousInput + " " + operatorSymbols[action];
    currentInput = "0";
    updateDisplay();
}

// ===== Perform the calculation =====
function calculate() {
    if (operator === null || previousInput === "") return;

    const prev = parseFloat(previousInput);
    const curr = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "add":
            result = prev + curr;
            break;
        case "subtract":
            result = prev - curr;
            break;
        case "multiply":
            result = prev * curr;
            break;
        case "divide":
            if (curr === 0) {
                currentInput = "Error";
                expressionText = "";
                operator = null;
                previousInput = "";
                updateDisplay();
                return;
            }
            result = prev / curr;
            break;
        default:
            return;
    }

    // Round to avoid long floating point results like 0.1 + 0.2 = 0.30000000000004
    result = Math.round(result * 100000000) / 100000000;

    expressionText = previousInput + " " + operatorSymbols[operator] + " " + currentInput + " =";
    currentInput = result.toString();
    operator = null;
    previousInput = "";
    updateDisplay();
}

// ===== Clear everything (AC button) =====
function clearAll() {
    currentInput = "0";
    previousInput = "";
    operator = null;
    expressionText = "";
    updateDisplay();
}

// ===== Delete the last character (DEL button) =====
function deleteLast() {
    if (currentInput.length === 1) {
        currentInput = "0";
    } else {
        currentInput = currentInput.slice(0, -1);
    }
    updateDisplay();
}

// ===== Convert current number to a percentage =====
function percent() {
    currentInput = (parseFloat(currentInput) / 100).toString();
    updateDisplay();
}

// ===== Attach click listeners to every button =====
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const number = button.dataset.number;
        const action = button.dataset.action;

        if (number !== undefined) {
            inputNumber(number);
        } else if (action === "clear") {
            clearAll();
        } else if (action === "delete") {
            deleteLast();
        } else if (action === "percent") {
            percent();
        } else if (action === "equals") {
            calculate();
        } else {
            // it's an operator: add, subtract, multiply, divide
            inputOperator(action);
        }
    });
});

// ===== Bonus: allow keyboard input too =====
document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") inputNumber(e.key);
    if (e.key === ".") inputNumber(".");
    if (e.key === "+") inputOperator("add");
    if (e.key === "-") inputOperator("subtract");
    if (e.key === "*") inputOperator("multiply");
    if (e.key === "/") { e.preventDefault(); inputOperator("divide"); }
    if (e.key === "Enter" || e.key === "=") calculate();
    if (e.key === "Backspace") deleteLast();
    if (e.key === "Escape") clearAll();
});

// Initial render
updateDisplay();
