const array = {
    nome: "vuvu félix",
    idade: 20,
    curso: "Energias Renovaveis",
    curso_Alternativo: "Engenharia de software",
    lema_motivador: "Nunca desistir!. Descansar é no avião"
}

const convert_obj = JSON.stringify(array)

console.log(convert_obj)

const convert_string = JSON.parse(convert_obj)

console.log(convert_string)