// A coleção Map é uma coleção do tipo chave valor

const caixa = document.getElementById("caixa")

let mapa = new Map()

mapa.set("myKey", "Bot para whatsapp")
mapa.set("propina", "Ir para a escola")
mapa.set("futebool", "jogar a bola")

if(mapa.has("fute")) {
    caixa.innerHTML = "A chave existe na coleção"
} else {
    caixa.innerHTML = "A chave não está na coleção"
}

//caixa.innerHTML = mapa.get("myKey")