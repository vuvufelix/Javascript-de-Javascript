const btn_esquerda = document.querySelector("#btn_esquerda")
const btn_direita = document.querySelector("#btn_direita")
const carro = document.querySelector("#carro")
const btn_parar = document.querySelector("#btn_parar")

const init = () => {
    carro.style.position= "relative"
    carro.style.left = "0px"
    carro.style.width = "100px"

    tamMax = window.innerWidth -  parseInt(carro.style.width)
}

let anima = null
let tamMax = null

const mover = (direcao) => {
    if(direcao > 0) {
        if(parseInt(carro.style.left) < tamMax) {
            carro.style.left = parseInt(carro.style.left) + (10*direcao) + "px"
            anima = setTimeout(mover, 20, direcao)
        } else {
            clearTimeout(anima)
        }
    } else if(direcao < 0) {
        if(parseInt(carro.style.left) >= 0) {
            carro.style.left = parseInt(carro.style.left) + (10*direcao) + "px"
            anima = setTimeout(mover, 20, direcao)
        } else {
            clearTimeout(anima)
        }
    } 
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

//window.onload=init()
window.addEventListener("load", init())

window.addEventListener("resize", () => {
    tamMax= window.innerWidth - parseInt(carro.style.width)
})