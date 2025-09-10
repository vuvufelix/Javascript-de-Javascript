// O accessKey permite-nos que agente defina uma tecla de atalho para um componete HTML

const q1 = document.getElementById("q1")
const q2 = document.getElementById("q2")
const posx = document.getElementById("posx")
const posy = document.getElementById("posy")
const largura = document.getElementById("largura")
const altura = document.getElementById("altura")

q1.accessKey= "b"
q2.accessKey= "n"

// Para acessar no teclado agente usa a tecla alt + b ou alt + n

console.log("q1: " + q1.accessKey)
console.log("q2: " + q2.accessKey)

q1.addEventListener("click", () => {

    posx.innerHTML += ""
    posy.innerHTML += ""
    largura.innerHTML += ""
    altura.innerHTML += ""

    let DOMRect_q1 = q1.getBoundingClientRect()

    posx.innerHTML += DOMRect_q1.x
    posy.innerHTML += DOMRect_q1.y
    largura.innerHTML += DOMRect_q1.width
    altura.innerHTML += DOMRect_q1.height
})

q2.addEventListener("click", () => {

    posx.innerHTML += ""
    posy.innerHTML += ""
    largura.innerHTML += ""
    altura.innerHTML += ""

    let DOMRect_q2 = q2.getBoundingClientRect()

    posx.innerHTML += DOMRect_q2.x
    posy.innerHTML += DOMRect_q2.y
    largura.innerHTML += DOMRect_q2.width
    altura.innerHTML += DOMRect_q2.height
})