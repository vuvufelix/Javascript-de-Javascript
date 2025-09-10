let numeros = [10, 20, 30, 40, 50, 60, 70, 80, 90]

let [a, b, c, ...d] = numeros

console.log(a)
console.log(b)
console.log(c)
console.log(d)
console.log("----------------------")
// O nome das propriedades deve ser o mesmo com as das variaveis.

let obj = {nome: "Félix", canal: "CFB Cursos", curso: "Javascript"}

let {nome, canal} = obj

console.log(nome)
console.log(canal)
console.log("----------------")

// Se eu quiser que o c3 me retorne branco e não azul eu uso: ,,c3 para pular uma casa

const cores = () => {
    return ["verde", "amarelo", "azul", "branco"]
}

let [c1, c2, ,c3] = cores()

console.log(c1)
console.log(c2)
console.log(c3)
console.log("----------------")

let texto = "Curso de javascript"

let [p1, p2, p3] = texto.split(" ")

console.log(p1)
console.log(p2)
console.log(p3)