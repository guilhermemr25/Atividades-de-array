let notas = [9, 8, 6, 4, 7, 5];

for (let i = 0; i < notas.length; i++) {
    if (notas[i] < 6) {
        console.log("Nota " + notas[i] + ": Reprovado");
    } else {
        console.log("Nota " + notas[i] + ": Aprovado");
    }
}