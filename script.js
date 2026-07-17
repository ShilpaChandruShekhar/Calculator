// Grab DOM elements
const currentOperandText = document.getElementById('current-operand');
const previousOperandText = document.getElementById('previous-operand');

let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let resetDisplayOnNextInput = false;

// Append a number or decimal point to the display
function appendNumber(number) {
    if (resetDisplayOnNextInput) {
        currentOperand = '';
        resetDisplayOnNextInput = false;
    }
    
    // Prevent multiple decimals
    if (number === '.' && currentOperand.includes('.')) return;
    
    // Prevent leading consecutive zeros
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
    updateDisplay();
}

// Set up the mathematical operator chosen
function chooseOperator(selectedOperation) {
    if (currentOperand === '') return;
    
    // If there's already an existing setup operation, compute it first
    if (previousOperand !== '') {
        compute();
    }
    
    operation = selectedOperation;
    previousOperand = currentOperand;
    currentOperand = '0';
    updateDisplay();
}

// Compute the final evaluation using safe float parsing
function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    if (isNaN(prev) || !operation) return;

    // Direct fallback if user taps equals without entering a fresh target variable
    let currentInput = isNaN(current) ? 0 : current;

    switch (operation) {
        case '+':
            computation = prev + currentInput;
            break;
        case '-':
            computation = prev - currentInput;
            break;
        case '*':
            computation = prev * currentInput;
            break;
        case '/':
            if (currentInput === 0) {
                alert("Cannot divide by zero!");
                clearScreen();
                return;
            }
            computation = prev / currentInput;
            break;
        default:
            return;
    }

    currentOperand = formatResult(computation);
    operation = undefined;
    previousOperand = '';
    resetDisplayOnNextInput = true;
    updateDisplay();
}

// Prevent giant floating point tail strings (e.g. 0.1 + 0.2)
function formatResult(num) {
    return parseFloat(num.toFixed(10)).toString();
}

// Clear all fields
function clearScreen() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
    updateDisplay();
}

// Delete last single character
function deleteNumber() {
    if (currentOperand === '0' || resetDisplayOnNextInput) return;
    if (currentOperand.length === 1) {
        currentOperand = '0';
    } else {
        currentOperand = currentOperand.toString().slice(0, -1);
    }
    updateDisplay();
}

// Keep the display updated with appropriate operator symbols
function updateDisplay() {
    currentOperandText.innerText = currentOperand;
    if (operation != null) {
        let displayOp = operation;
        if (operation === '*') displayOp = '×';
        if (operation === '/') displayOp = '÷';
        previousOperandText.innerText = `${previousOperand} ${displayOp}`;
    } else {
        previousOperandText.innerText = '';
    }
}

// BONUS: Keyboard Functionality Support mapping
document.addEventListener('keydown', event => {
    let key = event.key;
    
    if ((key >= '0' && key <= '9') || key === '.') {
        appendNumber(key);
    } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        chooseOperator(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // Stop unwanted trigger defaults
        compute();
    } else if (key === 'Backspace') {
        deleteNumber();
    } else if (key === 'Escape') {
        clearScreen();
    }
});