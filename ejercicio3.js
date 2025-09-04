// Ejercicio 3
let numero = Number(prompt("Ingresa un número positivo:"));

if (numero > 0) {
    for (let i = 1; i <= numero; i++) {
        console.log(i);
    }
} else {
    alert("Debes ingresar un número positivo.");
}