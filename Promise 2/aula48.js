// A promise veio para resolver o problema do javascript assíncrono

const numero = document.querySelector("#numero")
const btn_promessa = document.querySelector("#btn_promessa")

const promessa = () => {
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

    return promise
}

btn_promessa.addEventListener("click", (evento) => {
    numero.innerHTML = "Processando..."
    promessa().then(retorno => {
    
        numero.innerHTML = retorno
        numero.classList.remove("erro")
        numero.classList.add("ok")
    
    }).catch(error => {
        numero.innerHTML = error
        numero.classList.add("erro")
        numero.classList.remove("ok")
    })
})

numero.innerHTML = "Esperando..."