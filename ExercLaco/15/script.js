let valido;

do {
    valido = Number(prompt("Digite um número entre 1 e 10:"));
    if (valido < 1 || valido > 10) {
        alert("Número fora do intervalo permitido! Tente de novo.");
    }
} while (valido < 1 || valido > 10);

alert(`O número ${valido} é válido!`);