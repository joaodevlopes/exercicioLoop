let somaNotas = 0;

for (let i = 1; i <= 5; i++) {
    let nota = Number(prompt(`Digite a nota ${i}:`));
    somaNotas += nota;
}

let media = somaNotas / 5;
alert(`A média das 5 notas é: ${media.toFixed(2)}`);