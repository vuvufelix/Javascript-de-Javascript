class Npc {
    static alerta = false
    constructor(energia) {
        this.energia = energia
    }

    info() {
        console.log(`Energia: ${this.energia}`)
        console.log(`Alerta: ${Npc.alerta ? "SIM": "NÃO"}`)
        console.log("------------------------")
    }

    static setar_alerta = ()=> {
        Npc.alerta = true
    }
}

const npc1 = new Npc(100) // Istância
const npc2 = new Npc(80)
const npc3 = new Npc(10)

Npc.setar_alerta()
npc1.info()
npc2.info()
npc3.info()