/*
function* cores() {
    yield "Vermelho"
    yield "Amarelo"
    yield "Azul"
}

const itc = cores()

console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
*/

function* perguntas() {
    let nome = yield "Qual é o seu nome?"
    let esporte = yield "Qual é o seu esporte favorito?"
    return "O seu nome é " + nome + " , seu esporte favorito é " + esporte
}

const itp = perguntas()

console.log(itp.next().value)
console.log(itp.next("Fidelcio").value)
console.log(itp.next("Basketball").value)

function* contator() {
    let i = 0
    while(true) {
        yield i++
    }
}

const itc = contator()

for(let i = 0; i < 10; i++) {
    console.log(itc.next().value)
}