// O método every funciona da seguinte maneira: se todos elementos do array considirem com a
// minha lógica, ele me retorna true, se não ele me retorna false

const p_array = document.getElementById("array")
const btn_verificar = document.querySelector("#btnVerificar")
const resulado = document.querySelector("#resultado")

const elementos_array = [19, 115, 18, 21, 91, 151, 20]

p_array.textContent = "[" + elementos_array + "]"

btn_verificar.addEventListener("click", ()=> {
    const ret = elementos_array.every((elemento, indice, array) => {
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