const f = Symbol()
const g = Symbol()

let h = f === g

const nome = Symbol.for("fidelcio")
const outroNome = Symbol.for("miguel")

console.log(nome.description)
console.log(Symbol.keyFor(outroNome))