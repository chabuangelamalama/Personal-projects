const screen = document.getElementById('screen');
let currentInput = '';

function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    if (currentInput === '' && number !== '.') {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateScreen();
}

function appendOperator(operator) {
    if (currentInput === '') return;
    const lastChar = currentInput.slice(-1);
    if (['+', '-', '*', '/', '%'].includes(lastChar)) {
        currentInput = currentInput.slice(0, -1) + operator;
    } else {
        currentInput += operator;
    }
    updateScreen();
}

function clearScreen() {
    currentInput = '';
    updateScreen();
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    updateScreen();
}

function updateScreen() {
    screen.value = currentInput || '0';
}

function calculate() {
    if (currentInput === '') return;
    try {
      
        let expression = currentInput;
        if (expression.includes('%')) {
            expression = expression.replace(/%/g, '/100');
        }
        const result = eval(expression);
        currentInput = String(result);
        updateScreen();
    } catch (error) {
        screen.value = "Error";
        currentInput = '';
    }
}

