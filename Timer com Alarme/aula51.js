const div_data = document.querySelector("#div_data")
const div_relogio = document.querySelector("#div_relogio")

const btn_ativar = document.querySelector("#btn_ativar")
const btn_parar = document.querySelector("#btn_parar")
const tmp_alarme = document.querySelector("#tmp_alarme")
const hora_alarme = document.querySelector("#hora_alarme")
const timer = document.querySelector("#timer")

let som_alarme = new Audio("04_-_Lovely_(Feat._Khalid).mp3")
// Para o som tocar sem parar, ou seja loop infinito
som_alarme.loop = -1

let ts_atual = null
let ts_alarme = null
let alarme_ativado = false
let alarme_tocando = false

const data = new Date()

let dia = data.getDate()
dia = dia < 10 ? `0${dia}`: dia

let mes = data.getMonth()
mes = mes < 10 ? `0${mes}`: mes

const data_r = dia + " / " + mes + " / " + data.getFullYear()

const relogio = () => {

    const data = new Date()
    let hora = data.getHours()
    let minuto = data.getMinutes()
    let segundo = data.getSeconds()

    hora = hora < 10 ? `0${hora}`: hora
    minuto = minuto < 10 ? `0${minuto}`: minuto
    segundo = segundo < 10 ? `0${segundo}`: segundo
    
    div_relogio.innerHTML = `${hora}:${minuto}:${segundo}`

    if(alarme_ativado && !alarme_tocando) {
        if(data.getTime() >= ts_alarme) {
            alarme_tocando = true
            som_alarme.play()
            timer.classList.add("alarme")
        }
    } 
}

setInterval(() => {
    relogio()
}, 1000)

btn_ativar.addEventListener("click", () => {
    ts_atual = Date.now()
    ts_alarme = ts_atual + (tmp_alarme.value * 1000)
    alarme_ativado = true
    const dt_alarme = new Date(ts_alarme)
    hora_alarme.innerHTML = `Hora do alarme: ${dt_alarme.getHours()}:${dt_alarme.getMinutes()}:${dt_alarme.getSeconds()}`
})

btn_parar.addEventListener("click", () => {
    alarme_ativado = false
    alarme_tocando = false
    hora_alarme.innerHTML = "Hora do alarme:"
    tmp_alarme.value = 0
    timer.classList.remove("alarme")
    // Para pausar o som do alarme
    som_alarme.pause()
    // Aqui voltamos o tempo do som para 0
    som_alarme.currentTime = 0
})