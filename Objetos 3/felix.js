function Pessoa(nome, idade) {
    this.nome = nome
    this.idade = idade

    this.getNome = function() {
        return this.nome
    }

    this.getIdade = function() {
        return this.idade
    }

    this.setNome = function(nome) {
        this.nome = nome
    }

    this.setIdade = function(idade) {
        this.idade = idade
    }

    this.info = function() {
        console.log(`Nome: ${this.nome}`)
        console.log(`Idadel: ${this.idade}`)
        console.log("=======")
    }
}

const p1 = new Pessoa("vuvu félix", 20)
const p2 = new Pessoa("nzuzi teresa", 24)
const p3 = new Pessoa("Dinakumbundo Elizabeth Miguel João", 15)

console.log(p3.setNome("Dina feliciana miguel joão"))

p1.info()
p2.info()
p3.info()