
// Ejercicio 8: Encuentra los múltiplos de un número
let base = Number(prompt("Ingresa un número entero positivo para ver sus múltiplos entre 1 y 100:"));
if (base > 0) {
    for (let i = 1; i <= 100; i++) {
        if (i % base === 0) {
            console.log(i);
        }
    }
} else {
    alert("Debes ingresar un número entero positivo.");
}