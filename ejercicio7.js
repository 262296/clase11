// Ejercicio 7: Calculadora simple
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let operacion = prompt("Ingresa la operación (suma, resta, multiplicación, división):").toLowerCase();

switch (operacion) {
    case "suma":
        alert(`El resultado de la suma es: ${num1 + num2}`);
        break;
    case "resta":
        alert(`El resultado de la resta es: ${num1 - num2}`);
        break;
    case "multiplicación":
        alert(`El resultado de la multiplicación es: ${num1 * num2}`);
        break;
    case "división":
        if (num2 !== 0) {
            alert(`El resultado de la división es: ${num1 / num2}`);
        } else {
            alert("No se puede dividir por cero.");
        }
        break;
    default:
        alert("Operación inválida. Ingresa suma, resta, multiplicación o división.");
        break;
}