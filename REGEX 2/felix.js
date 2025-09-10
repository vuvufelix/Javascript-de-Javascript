let nome = new String("Vuuvu Félix Miguel João 2005")
let email = "vuvufelix2018@gmail.com"

console.log(nome.match(/\d/ig))
console.log(nome.match(/\s/ig))
console.log(nome.match(/\bf/ig))

console.log(nome.match(/u+/ig))

let numeros = "1 ,10 ,100 ,1000"

console.log(numeros.match(/10*/ig))

console.log(numeros.match(/10?/ig))