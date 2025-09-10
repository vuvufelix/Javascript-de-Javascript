const array = ["fidelcio", "miguel"];

[nome1, nome2] = array

console.log(nome1)
console.log(nome2)

let obj = {
    tipo: "pullback",
    referencia: "trader",
    canal: "lucas sales"
}

/*
let {tipo, ...referencia} = obj

console.log(tipo)
console.log(referencia)
*/

let {tipo, referencia, valores="1000.000 kz"} = obj

console.log(tipo)
console.log(referencia)
console.log(valores)
