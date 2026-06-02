let numeros
let resultado = 0
while(numeros != 0){
    numeros = Number(prompt("Digite um numero para somar e digite 0 se quiser parar: "))
    resultado+=numeros
}

alert(`O resultado da soma de todos os numeros digitados foi: ${resultado}`)