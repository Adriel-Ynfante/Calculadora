let display = '';
let lastResult = '';
let angleMode = 'deg'; 

function updateDisplay() {
    const mainDisplay = document.getElementById('mainDisplay');
    const secondaryDisplay = document.getElementById('secondaryDisplay');

    if (display === '') {
        mainDisplay.textContent = '0';
        secondaryDisplay.textContent = '';
    } else {
        mainDisplay.textContent = display;
        secondaryDisplay.textContent = lastResult ? `= ${lastResult}` : '';
    }
}

function appendToDisplay(value) {
    if (display === '0' && value !== '.') {
        display = value;
    } else {
        display += value;
    }
    updateDisplay();
}

function clearAll() {
    display = '';
    lastResult = '';
    updateDisplay();
}

function clearEntry() {
    display = '';
    updateDisplay();
}

function backspace() {
    display = display.slice(0, -1);
    updateDisplay();
}

function toggleSign() {
    if (display) {
        if (display.startsWith('-')) {
            display = display.slice(1);
        } else {
            display = '-' + display;
        }
        updateDisplay();
    }
}

function appendConstant(constant) {
    const constants = {
        'pi': Math.PI.toString(),
        'e': Math.E.toString()
    };
    appendToDisplay(constants[constant]);
}

function toggleMode(mode) {
    angleMode = mode;
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

function toRadians(degrees) {
    return degrees * Math.PI / 180;
}

function toDegrees(radians) {
    return radians * 180 / Math.PI;
}

function calculateFunction(func) {
    if (!display) return;

    try {
        let value = parseFloat(display);
        let result;

        switch (func) {
            case 'sin':
                result = angleMode === 'deg' ? Math.sin(toRadians(value)) : Math.sin(value);
                break;
            case 'cos':
                result = angleMode === 'deg' ? Math.cos(toRadians(value)) : Math.cos(value);
                break;
            case 'tan':
                result = angleMode === 'deg' ? Math.tan(toRadians(value)) : Math.tan(value);
                break;
            case 'sqrt':
                result = Math.sqrt(value);
                break;
            case 'log':
                result = Math.log10(value);
                break;
            case 'ln':
                result = Math.log(value);
                break;
            case 'factorial':
                result = factorial(value);
                break;
            case 'reciprocal':
                result = 1 / value;
                break;
            default:
                return;
        }

        if (isNaN(result) || !isFinite(result)) {
            display = 'Error';
        } else {
            display = result.toString();
            if (display.length > 12) {
                display = parseFloat(result).toExponential(6);
            }
        }

        updateDisplay();
    } catch (error) {
        display = 'Error';
        updateDisplay();
    }
}

function factorial(n) {
    if (n < 0 || n !== Math.floor(n)) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function calculate() {
    if (!display) return;

    try {
        // Reemplazar símbolos para evaluación
        let expression = display
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/\^/g, '**');

        // Validar paréntesis balanceados
        const openParens = (expression.match(/\(/g) || []).length;
        const closeParens = (expression.match(/\)/g) || []).length;

        if (openParens !== closeParens) {
            display = 'Error';
            updateDisplay();
            return;
        }

        let result = eval(expression);

        if (isNaN(result) || !isFinite(result)) {
            display = 'Error';
        } else {
            lastResult = result.toString();
            if (lastResult.length > 12) {
                lastResult = parseFloat(result).toExponential(6);
            }
            display = lastResult;
        }

        updateDisplay();
    } catch (error) {
        display = 'Error';
        updateDisplay();
    }
}

// Soporte para teclado
document.addEventListener('keydown', function (event) {
    const key = event.key;

    if (key >= '0' && key <= '9') {
        appendToDisplay(key);
    } else if (key === '.') {
        appendToDisplay('.');
    } else if (key === '+') {
        appendToDisplay('+');
    } else if (key === '-') {
        appendToDisplay('-');
    } else if (key === '*') {
        appendToDisplay('*');
    } else if (key === '/') {
        event.preventDefault();
        appendToDisplay('/');
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Escape') {
        clearAll();
    } else if (key === 'Backspace') {
        backspace();
    } else if (key === '(' || key === ')') {
        appendToDisplay(key);
    }
});

updateDisplay();
