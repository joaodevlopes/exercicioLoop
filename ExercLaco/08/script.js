let numero;

do {
    numero = Number(prompt("Digite un número positivo:"));
    if (numero < 0) {
        alert("Esse número é negativo!");
    }
} while (numero < 0);

alert(`Muito bem! Você digitou o número positivo: ${numero}`);