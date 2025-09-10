const long = document.getElementById("long")
const lati = document.getElementById("lati")

if(navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(mostrarLocalizacao, erroLocalizacao)
} else {
    console.log("Geolocalização não suportada")
}

function mostrarLocalizacao(posicao) {
    console.log(posicao)
    lati.innerHTML = `Latitude: ${posicao.coords.latitude}`
    long.innerHTML = `Longitude: ${posicao.coords.longitude}`
}

function erroLocalizacao() {
    console.log("erro ao obter a localização")
}