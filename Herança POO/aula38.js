// Herança é quando eu tenho classe que herda outra classe 

class Carro { // classe pai / Base
    constructor(nome, portas) {
        this.nome = nome
        this.portas = portas
        this.ligado = false
        this.vel = 0
        this.cor = undefined
    }

    ligados() {
        this.ligado = true
    }

    desligado() {
        this.ligado = false
    }

    setCor(cor) {
        this.cor = cor
    }

}

class Militar extends Carro {
    constructor(nome, portas, blindagem, monicao) { // Classe filho
        super(nome, portas)
        this.blindagem = blindagem
        this.monicao = monicao
        this.setCor("Verde")
    }

    atirar = function() {
        if(this.monicao > 0) {
            this.monicao --
        }
    }
}

class Utilitario extends Carro {
    constructor(nome, portas, Lugares) {
        super(nome, portas)
        this.Lugares = Lugares 
    }
}

const c1 = new Carro("Normal", 4)

c1.setCor("Preto")
c1.ligados()

const c2 = new Militar("Lutador", 1, 100, 50)

c2.setCor("Azul")

c2.ligados()
c2.atirar()
c2.atirar()
c2.atirar()
c2.atirar()

console.log(`Nome: ${c1.nome}`)
console.log(`Portas: ${c1.portas}`)
console.log(`Ligado: ${c1.ligado ? "Sim": "Não"}`)
console.log(`Velocidade: ${c1.vel}`)
console.log(`Cor: ${c1.cor}`)
console.log("......................................")

console.log(`Nome: ${c2.nome}`)
console.log(`Portas: ${c2.portas}`)
console.log(`Ligado: ${c2.ligado ? "Sim": "Não"}`)
console.log(`Velocidade: ${c2.vel}`)
console.log(`Cor: ${c2.cor}`)
console.log(`Blindagem: ${c2.blindagem}`)
console.log(`Munição: ${c2.monicao}`)
console.log("......................................")