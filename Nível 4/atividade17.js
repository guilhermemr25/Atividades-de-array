let notas = [9, 8, 6, 8, 7];
let soma = 0;

for (let i = 0; i < notas.length; i++) {
    soma = soma + notas[i];
}

let media = (soma / notas.length)
console.log("A média é: " + media);
