let contadorDivisiveis = 0;

for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0) {
        contadorDivisiveis++;
    }
}

alert(`Total de números entre 1 e 100 divisíveis por 7: ${contadorDivisiveis}`);