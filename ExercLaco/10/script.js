let num;
let qtePositivos = 0;

while (num !== 0) {
    num = Number(prompt("Digite um número (ou 0 para parar):"));
    if (num > 0) {
        qtePositivos++;
    }
}

alert(`Quantidade de números positivos digitados: ${qtePositivos}`);