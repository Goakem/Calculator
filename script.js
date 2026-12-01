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
    const screenContent = document.createElement('div');
    screenContent.classList.add('.content');
    screen.appendChild(screenContent);

    numberBtn.forEach( (btn) => {
        btn.addEventListener('click', updateVariable)
    });
    operatorBtn.forEach( (btn) => {
        btn.addEventListener('click', function (e) {
            // let clickCount = performance.eventCounts.get('click');
            if ((operatorClickCount >= 1) && !(numOne = '') && !(numTwo = '')) {
                console.log("This is the new numOne", numOne = operate(Number(numOne), Number(numTwo), operator));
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
        // if ((operatorClickCount >= 1) && !(numOne = '') && !(numTwo = '')) {
        //     numOne = result;
        //     screenContent.textContent = numOne;
        //     return numOne;
        // }
        screenContent.textContent = result;
        return result;
    });

    /*If an operator button is clicked the second time and the two operands
    numOne and numTwo are not an empty string '' run the operation and 
    assign the result to  numOne awaiting the new userInput as numTwo to perform the operation again
    
    Note that the newly clicked operator should be updated and as the operator clicked*/
