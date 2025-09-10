/*
const cursos = ["HTML", "CSS", "JAVASCRIPT", "PHP", "REACT"]
let c = cursos.map((elemento, indice) => {
    return elemento
})

console.log(c)
*/

/*
const el = document.getElementsByTagName("div")

let array = [...el]

array.map((element) => {
    element.innerHTML = "CFB Cursos"
})
*/

/*
const el = document.getElementsByTagName("div")

const val = Array.prototype.map.call(el, ({innerHTM})=> innerHTM)

console.log(val)
*/

const converterInt = (e) => parseInt(e)

let num = ["1", "2", "3", "4", "5"].map(converterInt)

console.log(num)