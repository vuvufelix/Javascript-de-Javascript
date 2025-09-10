class Carro { 
    constructor(nome, portas) {
        this.nome = nome
        this.portas = portas
        this.ligado = false
        this.vel = 0
        this.cor = undefined
    }

    carro_ligado() {
        this.ligado = true
    }

    carro_desligado() {
        this.ligado = false
    }

    setCor(cor) {
        this.cor = cor
    }
}

class Militar extends Carro {
    constructor(nome, portas, blindagem, municao) {
        super(nome, portas)
        this.blindagem = blindagem
        this.municao = municao

        this.setCor("Verde")
    }

    atirar() {
        if(this.municao > 0) {
            this.municao--
        }
    }
}

const c1 = new Carro("V8", 4)

console.log(c1.nome)
console.log(c1.portas)
c1.carro_ligado()
c1.setCor("Preta")
console.log(c1.cor)

const c2 = new Militar("Blindade de Guerra", 2, 5000, 50)

c2.atirar()
c2.atirar()
c2.atirar()
c2.atirar()
c2.atirar()

console.log("--------------------")
console.log(c2.nome)
console.log(c2.portas)
console.log(c2.blindagem)
console.log(c2.cor)
console.log(c2.municao)