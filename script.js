const displayElement = document.getElementById('display');
let currentInput = "";

function updateDisplay() {
    displayElement.innerText = currentInput || "0";
}

function appendNumber(number) {
    if (currentInput === "0" && number !== ".") {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function setOperator(operator) {
    // Basic validation to prevent double operators
    const lastChar = currentInput.slice(-1);
    if (["+", "-", "*", "/", "%", "^"].includes(lastChar)) return;
    
    currentInput += operator;
    updateDisplay();
}

function clearDisplay() {
    currentInput = "";
    updateDisplay();
}

function backspace() {
    currentInput = currentInput.toString().slice(0, -1);
    updateDisplay();
}

function calculate() {
    try {
        // Evaluate the string. We replace '^' with '**' for JS math if needed
        // but since we handled it in the button click, we use eval safely here
        let result = eval(currentInput.replace('×', '*').replace('÷', '/'));
        currentInput = result.toString();
        updateDisplay();
    } catch (error) {
        displayElement.innerText = "Error";
        currentInput = "";
    }
}

// Keyboard Support
document.addEventListener('keydown', (event) => {
    const key = event.key;
    if (/[0-9]/.test(key)) appendNumber(key);
    if (key === "+") setOperator("+");
    if (key === "-") setOperator("-");
    if (key === "") setOperator("");
    if (key === "/") setOperator("/");
    if (key === "Enter" || key === "=") calculate();
    if (key === "Backspace") backspace();
    if (key === "Escape") clearDisplay();
});