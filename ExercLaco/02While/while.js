let numero;

do {
    numero = Number(prompt("Digite um número maior que 100:"));

    if (numero <= 100 || isNaN(numero)) {
        alert("Erro: O valor digitado não é maior que 100. Tente novamente.");
    }

} while (numero <= 100 || isNaN(numero));

alert(`Sucesso! O número ${numero} é maior que 100.`);
console.log(`Sucesso! O número ${numero} é maior que 100.`);