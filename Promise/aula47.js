// A promise veio para resolver o problema do javascript assíncrono

const numero = document.querySelector("#numero")

let promise = new Promise((resolve, reject) => {

    let resultado = true

    setTimeout(() => {
        if(resultado) {
            resolve("Deu tudo certo")
        } else {
            reject("Deu tudo errado")
        }
    }, 3000)

})

promise.then(retorno => {

    numero.innerHTML = retorno
    numero.classList.remove("erro")
    numero.classList.add("ok")

}).catch(error => {
    numero.innerHTML = error
    numero.classList.add("erro")
    numero.classList.remove("ok")
})

numero.innerHTML = "Processando..."