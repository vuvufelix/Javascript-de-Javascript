// EXPRESSÕES REGULARES: são padrão de caracteres que eu defino, e eu posso
//  utilizar ela em algumas funções específica para mudar o comportamento dessas funções

let nome = new String("Vuvu Félix Miguel João")

// O search permite fazer pesquisas usando exxpressões regulares
// Para utilizarmos o regex agente começa colocando o: /DEFINIR PARÂMETROS/i
// O i -> diz que não usaremos o case, ou seja que não importa se usar a letra maiuscula ou minuscula
console.log(nome.search(/félix/i))

// A função match() ele nos retorna o primeiro u que ele encontrar na string, mas usando o regex 
// agente muda para nos retornar todos os u: que encontra na string. Exemplo: /u/g
// O g -> Significa global
console.log(nome.match(/u/g))

console.log(nome.replace(/félix/i, "Teste"))