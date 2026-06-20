let numeros = [6, 3, 7, 8, 1, 5];
let maiorNumero = numeros[0];

for (let i = 1; i < numeros.length; i++){
    if (numeros[i] > maiorNumero){
        maiorNumero = numeros[i];
    }
}

console.log("O maior número é: " + maiorNumero);