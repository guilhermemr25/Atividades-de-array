let notas = [9, 6, 8, 9, 7, 5];
let notasAcima = 0;

for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 7) {
        notasAcima = notasAcima + 1;
    }
}

console.log("Quantidade de notas boas: " + notasAcima);