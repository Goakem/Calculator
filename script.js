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
            console.log("This is numOne", numOne);
            return numOne;
        } else {
            numTwo += e.target.textContent;
            screenContent.textContent = numTwo;
            console.log("This is numTwo", numTwo);
            return numTwo;
        }
    }
    const numberBtn = document.querySelectorAll('.number');
    const screen = document.querySelector('.display');
    const operatorBtn = document.querySelectorAll('.operator');
    const equalSign = document.querySelector('.equator');
    const clearBtn = document.querySelector('.clear');
    const screenContent = document.createElement('div');
    screenContent.classList.add('.content');
    screen.appendChild(screenContent);

    numberBtn.forEach( (btn) => {
        btn.addEventListener('click', updateVariable)
    });
    operatorBtn.forEach( (btn) => {
        btn.addEventListener('click', function (e) {
            if ((operatorClickCount >= 1) && !(numOne === '') && !(numTwo === '')) {
                numOne = operate(Number(numOne), Number(numTwo), operator);
                screenContent.textContent = numOne;
                numTwo = '';
            }
            operator = e.target.textContent;
            console.log(operator);
            operatorClickCount++;
            console.log("The operator is clicked",operatorClickCount, " times");
            return operator;
        });
    })

    equalSign.addEventListener('click', function () {
        let result = operate(Number(numOne), Number(numTwo), operator);
        screenContent.textContent = result;
        return result;
    });

   /**
    When the clear button is clicked the whole operation of the calculator should reset
        What I have thought of so far is that the whole operators and clickCount should be 
        reset to default and the whole operation starts again
    */
   clearBtn.addEventListener('click', () => {
        numOne = '';
        numTwo = '';
        operator = '';
        operatorClickCount = 0;
        screenContent.textContent = '';
   });