let operand1 = '';
let operator = '';
let operand2 = '';

let screen = '';

let JUST_OPERATED = false;


function operate(operator, num1, num2) {
    let result = '';
    if (operator === '+') {
        result = add(Number(num1), Number(num2));
    } else if (operator === '-') {
        result = subtract(Number(num1), Number(num2));
    } else if (operator === '*') {
        result = multiply(Number(num1), Number(num2));
    } else if (operator === '/') {
        result = divide(Number(num1), Number(num2));
    } else {
        console.error(`Unknown operator: ${operator}`);
    }

    JUST_OPERATED = true;
    if (typeof(result) === 'number') {
        return roundToDecimal(result, 5);
    }

    return result;
}

function add(x, y) {
    return x + y;
}

function subtract(x, y) {
    return x - y;
}

function multiply(x, y) {
    return x * y;
}

function divide(x, y) {
    if (Number(y) === 0) {
        return "Um...No"
    }

    return x / y;
}

function roundToDecimal(num, decimalPlaces) {
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;
}

function clearEverything() {
    clearAllStorage();
    clearScreenDisplay();
}

function clearAllStorage() {
    operand1 = '';
    operator = '';
    operand2 = '';

    screen = '';
}

function clearScreenStorage() {
    screen = '';
}

function clearScreenDisplay() {
    document.querySelector('#screen').textContent = '';
}

function addToScreen(text) {
    screen = screen + text;
    document.querySelector('#screen').textContent = screen;
}

function numbersSectionButtonClicked(event) {
    if (event.target.id === 'btnClear') {
        clearEverything();
        updateDecimalButtonStatus();
        return;
    }

    const number = event.target.textContent;
    if (!operator && JUST_OPERATED) {
        JUST_OPERATED = false;
        clearEverything();
        operand1 = number;
    } else if (!operator) {
        operand1 = operand1 + number;
    } else if ((operand1 !== '') && operator && (operand2 === '')) {
        operand2 = operand2 + number;
        clearScreenDisplay();
        clearScreenStorage();
    } else {
        operand2 = operand2 + number;
    }

    addToScreen(number);
    updateDecimalButtonStatus();
}

function equalsClicked() {
    if ([operand1, operator, operand2].includes("")) {
        return;
    }

    const result = operate(operator, operand1, operand2);

    clearEverything();
    operand1 = result;
    addToScreen(result);
}

function operatorsSectionButtonClicked(event) {
    if (event.target.id === 'equals') {
        equalsClicked();
    } else if (operand1 === '') {
        return;
    } else if (!operator) {
        clearScreenStorage();
        clearScreenDisplay();
        operator = event.target.textContent;
    } else if (operand2 === '') {
        operator = event.target.textContent;
        return;
    } else {
        const result = operate(operator, operand1, operand2);

        clearEverything();
        operand1 = result;
        addToScreen(result);
        operator = event.target.textContent;
    }

    updateDecimalButtonStatus();
}

function updateDecimalButtonStatus() {
    const decimalButton = document.querySelector('#decimal');

    if (screen.includes('.')) {
        decimalButton.setAttribute('disabled', 'true');
    } else {
        decimalButton.removeAttribute('disabled');
    }
}

document.querySelector('#btnsNumbers').addEventListener('click', numbersSectionButtonClicked);
document.querySelector('#btnsOperators').addEventListener('click', operatorsSectionButtonClicked);
