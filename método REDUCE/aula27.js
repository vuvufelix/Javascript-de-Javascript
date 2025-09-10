//  O método reduce permite-nos fazer uma redução no array

const p_array = document.getElementById("array")
const btn_reduzir = document.querySelector("#btnReduzir")
const resulado = document.querySelector("#resultado")

const elementos_array = [19, 115, 18, 21, 91, 151, 20]
let aux = []

p_array.innerHTML = "[" + elementos_array + " ]"

btn_reduzir.addEventListener("click", ()=> {
    resulado.innerHTML = elementos_array.reduce((anterior, atual, posicaoDoAtual) => {
        aux.push(anterior)
        return atual + anterior
    })  
    resulado.innerHTML = `<br/> ${aux}`
})