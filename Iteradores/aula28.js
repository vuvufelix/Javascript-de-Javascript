const valores = [10, 55,3,43,54,66]
const it_valores = valores[Symbol.iterator]()

console.log(it_valores.next())
console.log(it_valores.next())
console.log(it_valores.next())
console.log(it_valores.next())
console.log(it_valores.next())
console.log(it_valores.next())
console.log(it_valores.next())


const texto = "Youtube"

const it_text = texto[Symbol.iterator]()

console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())
console.log(it_text.next())