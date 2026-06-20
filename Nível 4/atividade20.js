let numeros = [1, 2, 3, 4, 5, 6, 7, 8];
numerosPares = 0;

for (let i = 1; i < numeros.length; i++){
    if (numeros[i] % 2 === 0){
        numerosPares = numerosPares + 1;
    }
}

console.log("Quantidade de números pares: " + numerosPares);