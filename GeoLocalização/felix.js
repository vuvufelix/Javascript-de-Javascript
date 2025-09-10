const long = document.getElementById("long")
const lati = document.getElementById("lati")

if(navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(mostrarLocalizacao, erroLocalizacao)
} else {
    console.log("Localização não suportada!")
}

function mostrarLocalizacao(localizacao) {
    console.log(localizacao)
}

function erroLocalizacao() {
    console.log("Erro ao obter a localização")
}