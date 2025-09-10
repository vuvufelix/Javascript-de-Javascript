// Um array é uma coleção de dados 
let cores = ["Azul", "Verde", "Vermelho", ["claro", "medio", "escuro"]]
let cursos = ["HTML", "CSS", "JAVASCRIPT", cores]

cursos.unshift("Python")

cursos.shift()

console.log(cursos[3][3][1])