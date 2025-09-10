const nome = Symbol("nome")
const idade = Symbol("idade")

const Obj = {
    [nome]: "vuvu félix miguel joão",
    [idade]: 20
}

console.log(Obj[nome])
console.log(Obj[idade])