// O método some vem do some de alguns
// O método some precisa apenas que a minha lógica conside pelo menos com um dos elementos do array

const p_array = document.getElementById("array")
const btn_verificar = document.querySelector("#btnVerificar")
const resulado = document.querySelector("#resultado")

const elementos_array = [16,12,20,17,15,13,11]

p_array.textContent = "[" + elementos_array + "]"

btn_verificar.addEventListener("click", ()=> {
    const ret = elementos_array.some((elemento, indice, aray) => {
        if(elemento < 18) {
            resulado.innerHTML = "Array não conforme na posição " + indice   
        }
        return elemento >= 18
    })

    if(ret) {
        resulado.innerHTML = "OK"
    }

    //console.log(ret)
})