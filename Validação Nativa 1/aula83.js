const f_nome = document.querySelector("#f_nome")
const f_nota = document.querySelector("#f_nota")
const f_msg = document.querySelector("#f_msg")

document.querySelector("#btn_validar").addEventListener("click", (evento) => {
    evento.preventDefault()

    let msg = null

    // VAi 
    if(!f_nota.checkValidity()) {
        msg = f_nota.validationMessage
    }

    f_msg.innerHTML = msg
})

// Métodos de validação do DOM
// checkValidity()
// setCustomValidity()

// Propriedade de validação do DOM
// validity
// validationMessage

// Propriedades de validação