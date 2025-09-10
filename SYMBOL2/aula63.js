class Jogador {
    constructor(nome) {
        this.id = Symbol()
        this.nome = nome
    }
}

let jogadores = [new Jogador("j1"), new Jogador("j2"), new Jogador("j3"), new Jogador("j4")]

let s1 = jogadores[2].id

jogadores = jogadores.filter(jogador => {
    return jogador.id != s1
})
console.log(s1)
console.log(jogadores)