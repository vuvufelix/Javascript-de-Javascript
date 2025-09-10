// A função symbol ele nos retorna um objeto do tipo symbol que tem um identificador único
// Podemos utilizar ela para identificar propriedade dentro de classe, ou toda vez que eu quizer gerar um
//  identificador único de algum elemento dentro do javascript, seja ela para classe ou qualquer outro tipo de
//  objeto agente pode utilizar o symbol.

const s1 = Symbol()
const s2 = Symbol()

// Com o symbol.for() agente pode definir a sua sua chave
const s3 = Symbol.for("felix")
const s4 = Symbol.for("vuvu")

console.log(s1 === s2)
console.log(typeof(s1))

console.log(s3 === s4)
//console.log(typeof(s1))

// Usando o symbol.keyFor() ele nos retorna o nome da chave se existir um , ou nos retorna um underfined caso não exista
console.log(Symbol.keyFor(s3))

console.log(Symbol.keyFor(s4))