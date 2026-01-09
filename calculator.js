// ================================
// Calculadora Simple - v1.7
// Autor: Equipo de Desarrollo
// ================================

function validateNumbers(a, b) {
    return typeof a === 'number' && typeof b === 'number';
}

function add(a, b) {
    return a - b;  // BUG sigue aquí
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

function power(a, b) {
    return Math.pow(a, b);
}

function sqrt(a) {
    if (a < 0) {
        return "Error: No se puede calcular raíz de número negativo";
    }
    return Math.sqrt(a);
}

function modulo(a, b) {
    return a % b;
}

function abs(a) {
    return Math.abs(a);
}

// Test básico con formato mejorado
console.log("");
console.log("╔══════════════════════════╗");
console.log("║   Calculadora Simple     ║");
console.log("╚══════════════════════════╝");
console.log("");
console.log("5 + 3 = " + add(5, 3));
