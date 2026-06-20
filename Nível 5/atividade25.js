let tarefas = ["Varrer a casa", "Lavar a louça", "Lavar banheiro", "Lavar roupas", "Lavar o carro"];

for (let i = 0; i < tarefas.length; i++) {
    console.log(tarefas[i]);
}

tarefas.push("Passear com o cachorro");

// \n serve para pular linha
console.log("\n---Lista Atualizada---");
for (let i = 0; i < tarefas.length; i++) {
    console.log(tarefas[i]);
}