let checaPar;

do {
    checaPar = Number(prompt("Digite um número (o programa para se for ÍMPAR):"));
} while (checaPar % 2 === 0);

alert(`O número ${checaPar} é ímpar! Programa encerrado.`);