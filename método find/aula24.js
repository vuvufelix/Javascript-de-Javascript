// O método find nos permite-nos pesquisar valores em um array, 
// e se ele encontrar este valor ele nos retorna o valor encontrado, se ele achar o elemento 
// ele retorna true, se não achar retorna false

const p_array = document.getElementById("array")
const txt_pesquisar = document.querySelector("#txt_pesquisar")
const btn_pesquisar = document.querySelector("#btnPesquisar")
const resulado = document.querySelector("#resultado")

const elementos_array = [10, 5, 8, 2, 9, 15, 20]

p_array.textContent = elementos_array

btn_pesquisar.addEventListener("click", ()=> {
    const result = elementos_array.find(elemento => {
        if(elemento == txt_pesquisar.value) {
            resulado.innerHTML = "Valor pesquisado " + elemento
            return elemento
        } else if(txt_pesquisar.value == "") {
            resulado.textContent = "Por favor digite uma informação"
        } else {
            resulado.textContent = "Valor não encontrado!"
        }
    })

    console.log(result)
})