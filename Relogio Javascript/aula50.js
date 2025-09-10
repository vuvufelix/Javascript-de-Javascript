const div_data = document.querySelector("#div_data")
const div_relogio = document.querySelector("#div_relogio")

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
}

setInterval(() => {
    relogio()
}, 1000)