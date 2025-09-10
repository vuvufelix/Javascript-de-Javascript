// O método getBoundingClientRect nos retorna as propriedades como a posição e o tamanho dos elementos 

const q1 = document.getElementById("q1")
const q2 = document.getElementById("q2")
const posx = document.getElementById("posx")
const posy = document.getElementById("posy")
const largura = document.getElementById("largura")
const altura = document.getElementById("altura")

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