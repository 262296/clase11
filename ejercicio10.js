// Ejercicio 10: Adivina el número
let secreto = Math.floor(Math.random() * 10) + 1;
let adivinaste = false;

for (let intento = 1; intento <= 3; intento++) {
    let respuesta = Number(prompt(`Intento ${intento}: Adivina el número entre 1 y 10:`));
    if (respuesta === secreto) {
        alert("¡Felicitaciones! Adivinaste el número.");
        adivinaste = true;
        break;
    }
}

if (!adivinaste) {
    alert(`No lograste adivinar. El número era ${secreto}.`);
}