const btn_alert = document.getElementById("btn_alert")
const btn_confirm = document.getElementById("btn_confirm")
const btn_prompt = document.getElementById("btn_prompt")

btn_alert.addEventListener("click", (evento) => {
    alert("Olá como você está?")
})

btn_confirm.addEventListener("click", (evento) => {
    const ret = confirm("Você está aprendendo muito?")
    console.log(ret)
    if(ret == true) {
        console.log("Botão ok precionado!")
    } else {
        console.log("Botão cancelar precionado!")
    }
})

btn_prompt.addEventListener("click", (evento) => {
    const nome = prompt("Digite seu nome", "Digite seu nome aquí")
    if(nome == null) {
        console.log("Botão CANCELAR precionado")
    } else {
        console.log("Nome digitado " + nome)
    }
})