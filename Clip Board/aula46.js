const teclasNum = [...document.querySelectorAll(".num")]
const teclasOP = [...document.querySelectorAll(".op")]
const teclaRes = document.querySelector(".res")
const display = document.querySelector(".display")
const ton = document.querySelector("#ton")
const tlimpar = document.querySelector("#tlimpar")
const res = document.querySelector(".res")
const tcopy = document.querySelector("#tcpy")
const teste = document.querySelector("#teste")

let sinal = false

teclasNum.forEach(el => {
    el.addEventListener("click", (evento) => {
        display.innerHTML += evento.target.innerHTML
    })
})
 
teclasOP.forEach(el => {
    el.addEventListener("click", (evento) => {
        if(!sinal) {
            sinal = true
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
    display.innerHTML = "0"
})

tcopy.addEventListener("click", (event) => {
    // Copiando para a área de transferencia do windows
     
    //navigator.clipboard.writeText(teste.value)

    // Obs: Quando agente usar este método no celular agente precisa
    // usar o método select() primeiro e o método setSelectionRange(0, 9999999999).
    /*
    exemplo: 1)teste.select()
    2) navigator.clipboard.writeText(teste.value)
    */
   
   navigator.clipboard.writeText(display.innerHTML)
   
})