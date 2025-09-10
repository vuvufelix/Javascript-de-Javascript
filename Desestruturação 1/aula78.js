// Desestruturação é uma expressão que permite agente extrair 
// dados de um objeto ou de um array e associar estes dados a variaveis distintas

/*

let a, b, c, d

[a, b, c, d] = [10, 20, 30, 40]

console.log(a)
console.log(b)
console.log(c)
console.log(d)

({a, b, c, d} = {a: "verde" , b: "amarelo" , c: "azul" , d: "branco"})

console.log(a)
console.log(b)
console.log(c)
console.log(d)

*/

let numeros = [50, 60, 70, 80]

let [e, f, g, h] = numeros

console.log(e)
console.log(f)
console.log(g)
console.log(h)

let a, b, c, d

// Colocando valor padrão
[a, b=0, c=0, d=0] = [10]

console.log("---------------")
console.log(a)
console.log(b)
console.log(c)
console.log(d)

let num = () => {
    return [10, 20, 30, 40]
}

let [i, j, k, l] = num()

console.log("----------------")
console.log(i)
console.log(j)
console.log(k)
console.log(l)