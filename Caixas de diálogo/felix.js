const btn_alert = document.getElementById("btn_alert")
const btn_confirm = document.getElementById("btn_confirm")
const btn_prompt = document.getElementById("btn_prompt")

btn_alert.addEventListener("click", (evento) => {
    alert("Olá, tudo fx com você ? Eu sou o vuvu félix, clicke no prompt para me dizeres o seu nome.")
})

btn_confirm.addEventListener("click", (evento) => {
    const resp = confirm("Você já falou o seu nome?")
    if(resp) {
        console.log("Muito bem (:. Estou feliz por saber!")
    } else {
        console.log("Por favor Diz o seu nome para mim!")
    }
})

btn_prompt.addEventListener("click", (evento) => {
    const entrada = prompt("Amigão diz para mim o seu nome por favor!", "O seu nome é ?")

    if(entrada) {
        alert(`Saudações ${entrada}, seja muito bem vindo para o nosso sistema`)
    } else {
        let resp = confirm("Desejas cancelar ?")

        if(resp) {
            alert("Envio de nome cancelado. ):")
        } else {
            prompt("Amigão diz para mim o seu nome por favor!", "O seu nome é ?")
        }
    }
})