// A função geradora tem o seu retorno adiado até o momento que agente precisa desse retorno

/*
function* cores() {
    yield "Vermelho"
    yield "Verde"
    yield "Azul"
}

const itc = cores()

console.log(itc.next().value)
console.log(itc.next().value)
console.log(itc.next().value)
*/

/*
function* perguntas() {
    const nome = yield "Qual é o seu nome?"
    const esporte = yield "Qual é o seu esporte favorito?"
    return "Seu nome é " + nome + " , seu esporte favorito é " + esporte
}

const itp = perguntas()

console.log(itp.next().value)
console.log(itp.next("Félix").value)
console.log(itp.next("Futebool").value)
*/

/*
function* contator() {
    let i = 0
    while(true) {
        yield i++
    }
}

const itc = contator()
for (let i = 0; i < 10; i++) {
    console.log(itc.next().value)   
}
*/