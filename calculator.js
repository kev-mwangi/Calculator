const calculationHistory = [];

function add(a, b) {
    const result = a + b;
    calculationHistory.push({ operation: "addition", operands: [a, b], result });
    return result;
}

function subtraction(a, b) {
    const result = a - b;
    calculationHistory.push({ operation: "subtraction", operands: [a, b], result });
    return result;
}

function multiply(a, b) {
    const result = a * b;
    calculationHistory.push({ operation: "multiplication", operands: [a, b], result });
    return result;
}

function division(a, b) {
    if (b == 0) {
        console.log("Cannot divide by 0");
        return null;
    }

    const result = a / b;
    calculationHistory.push({ operation: "division", operands: [a, b], result });
    return result;
}

function displayHistory() {
    console.log("Calculation History:");
    calculationHistory.forEach((calc, index) => {
        console.log(
            `${index + 1}: ${calc.operands[0]} ${calc.operation} ${calc.operands[1]} = ${calc.result}`
        );
    });
}

add(7, 3);
subtraction(5, 2);
multiply(3, 2);
division(15, 5);

displayHistory();