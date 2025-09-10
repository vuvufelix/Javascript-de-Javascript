const data_res = document.querySelector("#data")

const data = new Date()

let dia = data.getDate() < 10 ? `0${data.getDate()}` : data.getDate()

let mes = data.getMonth()
mes = mes < 10 ? `0${mes}`: mes

const data_r = dia + " / " + mes + " / " + data.getFullYear()

//console.log(Date.now()) // TimeStamp

console.log(data)
console.log(data.toDateString())
data_res.innerHTML = data_r

/*

getDate() = Dia do mês
getDay() = Dia da semana (número)
getFullYear() = Ano com 4 dígitos
getHours() = Horas
getMilliseconds() = Millisegundos
getMinutes() = Minutos
getMonth() = Mês
getSeconds() = Segundos
getTime() = TimesTamp (millisegundos desde 1 de janeiro de 1970, 00:00:00 UTC)
Date.now() = TimesTamp (millisegundos desde 1 de janeiro de 1970, 00:00:00 UTC)
getTimezoneOffset() = Timezone de localidade
setDate() = Define um dia do mês para a data
setMonth() = Define um mês para a data
setFullYear() = Define um ano para a data
setHours() = Define horas
setMinutes() = Define Minutos
setSeconds() = Define Segundos
setMilliseconds() = Define millisegundos
toDateString() = Retorna somente a data

*/