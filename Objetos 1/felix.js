class Carro {
    constructor(nome, tipo) {
        this.nome = nome
        if(tipo == 1) {
            this.tipo = "Esportivo"
        } else if(tipo == 2) {
            this.tipo = "Normal"
        }
    }

    info() {
        console.log(`Nome do carro: ${this.nome} - Tipo do carro: ${this.tipo}`)
    }
}

const p1 = new Carro("Huindai Sonata", 1)
const p2 = new Carro("Jetour", 2)

p1.info()
p2.info()