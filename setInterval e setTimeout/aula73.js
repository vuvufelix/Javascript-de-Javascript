const btn_esquerda = document.querySelector("#btn_esquerda")
const btn_direita = document.querySelector("#btn_direita")
const carro = document.querySelector("#carro")
const btn_parar = document.querySelector("#btn_parar")

const init = () => {
    carro.style.position= "relative"
    carro.style.left = "0px"
}

let anima = null

const mover = (direcao) => {
    carro.style.left = parseInt(carro.style.left) + (10*direcao) + "px"
    anima = setTimeout(mover, 20, direcao)
}

btn_esquerda.addEventListener("click", (evento) => {

    clearTimeout(anima)
    mover(-1)

})

btn_direita.addEventListener("click", (evento) => {

    clearTimeout(anima)
    mover(1)
})

btn_parar.addEventListener("click", (evento) => {

    clearTimeout(anima)

})

window.onload=init()
//window.addEventListener("load", init())