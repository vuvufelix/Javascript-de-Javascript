// Objetos literais

const pessoa = {
    nome: "vuvu félix",
}

const p1 = pessoa
const p2 = pessoa

p1["nome"] = "fidelcio" // caso1
//  Ou
p2.nome = "Magrelo" // caso 2

// Obs: Podemos utilizar a sintaxe do ponto como no caso 2 ou podemos utilizar o método de aspas como no caso 1 

console.log(pessoa.nome)