let opcao;

do {
    opcao = Number(prompt("Escolha uma opção:\n1 - Iniciar\n2 - Ajuda\n3 - Sair"));
    
    if (opcao === 1) {
        alert("Iniciando o sistema...");
    } else if (opcao === 2) {
        alert("Menu de ajuda acessado.");
    } else if (opcao !== 3) {
        alert("Opção inválida!");
    }
    
} while (opcao !== 3);

alert("Você saiu do programa.");