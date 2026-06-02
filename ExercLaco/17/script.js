let entrada;
let qteNegativos = 0;

while (entrada !== 0) {
    entrada = Number(prompt("Digite um número (ou 0 para parar):"));
    if (entrada < 0) {
        qteNegativos++;
    }
}

alert(`Quantidade de números negativos digitados: ${qteNegativos}`);