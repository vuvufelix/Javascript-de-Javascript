const teclasNum = [...document.querySelectorAll(".num")]
const teclasOP = [...document.querySelectorAll(".op")]
const teclaRes = document.querySelector(".res")
const display = document.querySelector(".display")
const ton = document.querySelector("#ton")
const tlimpar = document.querySelector("#tlimpar")
const res = document.querySelector(".res")
const tseparador = document.querySelector("#tseparador")

let sinal = false
let sinalOp = false
let sinalVirgula = false

teclasNum.forEach(el => {
    el.addEventListener("click", (evento) => {
        sinal = false
        if(!sinalOp) {
            sinalOp = true
            if(display.innerHTML == "0") {
                display.innerHTML = ""

            }
        }

        if(evento.target.innerHTML == ",") {
            if(!sinalVirgula) {
                sinalVirgula = true
                display.innerHTML += evento.target.innerHTML    
            }
        } else {
            display.innerHTML += evento.target.innerHTML
        }

    })
})

teclasOP.forEach(el => {
    el.addEventListener("click", (evento) => {
        if(!sinal) {
            sinal = true
            sinalVirgula = false
            if(display.innerHTML == "0") {
                display.innerHTML = ""
            }
            if(evento.target.innerHTML == "x") {
                display.innerHTML += "*"
            } else {
                display.innerHTML += evento.target.innerHTML
            }
        }
    })
    console.log(el.getAttribute("id"))
})

tlimpar.addEventListener("click", () => {
    sinal = false
    sinalOp = false
    display.innerHTML = "0"
})

res.addEventListener("click", () => {
    let res = eval(display.innerHTML)
    display.innerHTML = res
})