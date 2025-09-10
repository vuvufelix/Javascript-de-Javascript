const q1 = document.getElementById("q1")
const q2 = document.getElementById("q2")
const posx = document.getElementById("posx")
const posy = document.getElementById("posy")
const largura = document.getElementById("largura")
const altura = document.getElementById("altura")

q1.addEventListener("click", () => {

    const values = q1.getBoundingClientRect()

    posx.textContent = "posx:" + values.x
    posy.textContent = "posy:" + values.y
    largura.textContent = "largura:" + values.width
    altura.textContent = "altura:" + values.height

})

q2.addEventListener("click", () => {

    const values = q2.getBoundingClientRect()

    posx.textContent = "posx:" + values.x
    posy.textContent = "posy:" + values.y
    largura.textContent = "largura:" + values.width
    altura.textContent = "altura:" + values.height

})

q1.accessKey = "f"
q2.accessKey = "g"