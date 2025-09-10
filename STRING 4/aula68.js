// MÉTODOS IMPLEMENTADOS APARTIR DO ES6

let nome = new String("Vuvu Félix Miguel João")

// A função startsWith() verifica se a nossa string começa com que eu vou indicar aquí, 
// se sim ele nos retorna um true, se não ele nos retorna um false
console.log(nome.startsWith("Félix"))

// A função endsWith() verifica se a nossa string termina com que eu vou indicar aquí, 
// se sim ele nos retorna um true, se não ele nos retorna um false
console.log(nome.endsWith("João"))

// Para verificar se existe algo no meio da minha strings agente utiliza a função includes()
// Se existe ele nos retorna um true se não existe ele nos retorna um false

console.log(nome.includes("Félix"))

// O método repeat() nos permite dizer quantas vezes agente deseja repetir uma string
console.log(nome.repeat(4))

// esta função converte o código do caracter em seu próprio valor
console.log(nome.charCodeAt(0))
console.log(nome.charCodeAt(1))
console.log(nome.charCodeAt(2))
console.log(nome.charCodeAt(3))

console.log(String.fromCodePoint(118))