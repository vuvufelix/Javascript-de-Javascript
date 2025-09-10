const f_nome = document.querySelector("#f_nome")
const f_nota = document.querySelector("#f_nota")
const f_msg = document.querySelector("#f_msg")

document.querySelector("#btn_validar").addEventListener("click", (evento) => {
    evento.preventDefault()

    let mensagem = null

    if(!f_nome.checkValidity()) {
        mensagem = f_nome.validationMessage
    } else if(!f_nota.checkValidity()) {
        mensagem += f_nota.validationMessage
    }

    f_msg.textContent = mensagem
})