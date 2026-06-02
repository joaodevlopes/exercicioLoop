let senha;

do {
    senha = prompt("Digite a senha:");
    if (senha !== "1234") {
        alert("Senha incorreta! Tente novamente.");
    }
} while (senha !== "1234");

alert("Acesso permitido");