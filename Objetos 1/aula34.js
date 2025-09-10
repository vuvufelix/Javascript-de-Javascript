class Carro {
    constructor(nome, tipo) {
        this.nome = nome
        if(tipo == 1) {
            this.tipo = "Esportivo"
            this.velmax = 300
        } else if(tipo == 2) {
            this.tipo = "Utilitário"
            this.velmax = 100
        } else if(tipo == 3) {
            this.tipo = "Passeio"
            this.velmax = 160
        } else {
            this.tipo = "Militar"
            this.velmax = 180
        }
    }
    info() {
        console.log("Nome " + this.nome)
        console.log("Tipo " + this.tipo)
        console.log("V.Max " + this.velmax)
    }
}

let c1 = new Carro("Rapidão", 1)
let c2 = new Carro("Super luxo", 3)
let c3 = new Carro("bombadão", 4)
let c4 = new Carro("Carrego tudo", 2)

//c1.info()
//c2.info()