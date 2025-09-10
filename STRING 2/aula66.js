let nome = new String("Félix")
let nome2 = new String("Félix")
let canal = new String("CFB Cursos")

// Esta função localeCompare() serve para fazer a comparação de duas strings
// Isso é a forma correta de comparar objetos strings
// Quando ele nos retorna 0 isso significa que as duas strings são iguais
// Quando ele nos retorna -1 ou 1 isso significa que as duas strings são diferentes
console.log(nome.localeCompare(nome2))

// O replace() substitui no determinado caracter da string pelo o indicado
console.log(nome.replace("x", "z"))

// O search() pesquisa a o que eu indicar dentro da minha string
console.log(canal.search("Cursos"))

// O slice() ela faz o corte da nossa strings e retorna a string que foi cortada
console.log(canal.slice(0, 3))

// O split() nos retorna um array
console.log(nome.split(" "))