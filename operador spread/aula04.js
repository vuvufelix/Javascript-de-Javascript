// Spread Operator

//  O operador spread ele quebra um array, spread significa espalhar (...)

/*
const jogador1 = {nome: "vuvu felix", energia: 100, vidas: 2, magia: "makumba"}
const jogador2 = {nome: "fidelcio", energia: 100, vidas:5, velocidade: 80}
const jogador3 = {...jogador1, ...jogador2}

let n1 = [10, 20, 30]
let n2 = [11, 22, 33, 44, 55]
let n3 = [...n1, ...n2]

console.log("n1: " + n1)
console.log("n2: " + n2)
console.log("n3: " + n3)

console.log(jogador3)

const soma = (v1, v2, v3) => {
    return v1+v2+v3
}

let valores = [1,5,4]
console.log(soma(...valores))

const objs = document.getElementsByTagName("div")
const objs1 = [...document.getElementsByTagName("div")]

objs1.forEach((element => {
    element.innerHTML = "Curso em video"
}))

console.log(objs)
console.log(objs1)
*/