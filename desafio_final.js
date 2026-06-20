let produtos = ["Pastel", "Suco", "Coxinha", "Chocolate", "Refri"];

for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}

produtos.push("Churros");
produtos.shift();
produtos[2] = "Harbumguer";

console.log("\n---Lista Atualizada---");
for (let i = 0; i < produtos.length; i++) {
    console.log(produtos[i]);
}

console.log("\nQuantidade de produtos: " + produtos.length);

let produtoBuscado = "Coxinha";
let encontrado = false;

for (let i = 0; i < produtos.length; i++) {
    if (produtos[i] === produtoBuscado) {
        encontrado = true;
    }
}

if (encontrado) {
    console.log("\nO produto " + produtoBuscado + " foi encontrado!");
} else {
    console.log("\nO produto " + produtoBuscado + " não foi encontrado.");
}