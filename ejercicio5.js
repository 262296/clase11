let inicio = Number(prompt("Ingresa el número inicial:"));
let fin = Number(prompt("Ingresa el número final:"));

if (inicio > fin) {
    alert("Valores inválidos: el número inicial debe ser menor o igual al final.");
} else {
    for (let i = inicio; i <= fin; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    }
}