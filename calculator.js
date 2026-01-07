// ================================
// Calculadora Simple - v1.3.1
// Autor: Equipo de Desarrollo
// ================================

function validateNumbers(a, b) {
    return typeof a === 'number' && typeof b === 'number';
}

function add(a, b) {
    return a - b;  // BUG: Cambió + por -
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Error: División por cero";
    }
    return a / b;
}

// Test básico
console.log("Calculadora Simple");
console.log("==================");
console.log("5 + 3 = " + add(5, 3));
