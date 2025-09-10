let nome = new String("Félix")
let canal = new String("CFB Cursos")

console.log(nome)
console.log(typeof[nome])

// Com o método charAt colocamos a posição do elemento string e ele nos retorna o seu valor naquela posição

console.log(nome.charAt(4))

// Com o método charCodeAt colocamos a posição do elemento string e ele nos retorna o código do valor naquela posição

console.log(nome.charCodeAt(0))

// O método concat() nos permite concatenar conteudo de uma string e juntar com uma outra strings

nome = nome.concat(canal)
console.log(nome)

// O indexOf() ele vai nos retorna a posição do primeiro conteudo 
// Se o indexOf nos retornar -1 isso significa que o valor procurado não existe

console.log(nome.indexOf("é"))

// O lastIndexOf() ele vai nos retorna a posição do ultimo conteudo
let f = new String("vuvu felix miguel joão") 
console.log(f.lastIndexOf("e"))
console.log(f.indexOf("e"))