function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let numOne = '';
let numTwo = '';
let operator = '';
let operatorClickCount = 0;

function operate(numOne, numTwo, operator) {
    if (operator === '+') {
        return add(numOne, numTwo);
    } else if (operator === '-') {
        return subtract(numOne, numTwo);
    } else if(operator === '*'){
        return multiply(numOne, numTwo);
    } else if(operator === '/'){
        return divide(numOne, numTwo);
    }
}

function updateVariable(e) {
    if (operator === '' ) {
        numOne += e.target.textContent;
        screenContent.textContent = numOne;
        return numOne;
    } else {
        numTwo += e.target.textContent;
        screenContent.textContent = numTwo;
        return numTwo;
    }
}
    const numberBtn = document.querySelectorAll('.number');
    const screen = document.querySelector('.display');
    const operatorBtn = document.querySelectorAll('.operator');
    const equalSign = document.querySelector('.equator');
    const clearBtn = document.querySelector('.clear');
    const screenContent = document.querySelector('.content');
    screen.appendChild(screenContent);

    numberBtn.forEach( (btn) => {
        btn.addEventListener('click', updateVariable)
    });
    operatorBtn.forEach( (btn) => {
        btn.addEventListener('click', function (e) {
            if ((operatorClickCount >= 1) && !(numOne === '') && !(numTwo === '') && !(numTwo === '0')) {
                numOne = operate(Number(numOne), Number(numTwo), operator);
                screenContent.textContent = numOne;
                numTwo = '';
            }
            operator = e.target.textContent;
            operatorClickCount++;
            return operator;
        });
    })

    equalSign.addEventListener('click', function () {
        if ((operator === '/') && (numTwo === '0')) {
            return screenContent.textContent = "Don't divide by '0'";
        }
        let result = operate(Number(numOne), Number(numTwo), operator);
        screenContent.textContent = result;
        numOne = '';
        numTwo = '';
        operator='';
        operatorClickCount = 0;
        return result;
    });

   clearBtn.addEventListener('click', () => {
        numOne = '';
        numTwo = '';
        operator = '';
        operatorClickCount = 0;
        screenContent.textContent = '';
   });
