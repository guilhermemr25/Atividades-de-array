let numeros = [6, 3, 7, 8, 1, 5];
let menorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++){
    if (numeros[i] < menorNumero){
        menorNumero = numeros[i];
    }
}

console.log("O menor número é: " + menorNumero);