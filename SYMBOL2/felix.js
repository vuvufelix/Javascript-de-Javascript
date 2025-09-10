class Jogador {
    constructor(nome) {
        this.id = Symbol()
        this.nome = nome
    }
}

const jogadores = [new Jogador("félix"), new Jogador("jovany"), new Jogador("claudio")]

const s1 = jogadores[1].id

jogadores.map(j => {
    if(j.id !== s1) {
        return console.log(j)
    }
})