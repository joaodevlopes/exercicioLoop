let inicio = Number(prompt("Digite um número para iniciar a contagem regressiva:"));

console.log(`Iniciando contagem a partir de ${inicio}:`);
for (let i = inicio; i >= 0; i--) {
    console.log(i);
}