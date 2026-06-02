let numeroFatorial = Number(prompt("Digite um número para calcular o fatorial:"));
let resultadoFatorial = 1;
let multiplicador = numeroFatorial;

while (multiplicador > 1) {
    resultadoFatorial *= multiplicador;
    multiplicador--;
}

alert(`O fatorial de ${numeroFatorial} é: ${resultadoFatorial}`);