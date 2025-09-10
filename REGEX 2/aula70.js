// EXPRESSÕES REGULARES: são padrão de caracteres que eu defino, e eu posso
//  utilizar ela em algumas funções específica para mudar o comportamento dessas funções

let nome = new String("Vuvu Félix Miguel João 2005")
let email = "vuvufelix2018@gmail.com"

// Para criar padrões agente pode utilizar os: []. Exemplo: /[ix]/ig
// Com isso ele vai procurar onde tem o i e o x na nossa string
console.log(nome.match(/[ix]/ig))

// Se agente quizer encontrar caracteres de x até o y agente usa: -. Exemplo: /[a-n]/
// O | -> significa: e
console.log(email.match(/[a-n|0-9]/ig))

//============================================//
//     Também existem os metas caracteres     //
//============================================//

// O \d -> significa que ele vai nos retornar somente dígitos numéricos
// O \s -> significa que ele vai nos retornar os espaços
// O \b -> significa que ele vai nos retornar caracteres alfa numéricos

console.log(nome.match(/\d/ig)) // Números
console.log(nome.match(/\s/ig)) // Espaços
console.log(nome.match(/\bf/ig)) // DWORDS

//=================================================================//
//        Também existem dentro do regex os quantificadores        //
//=================================================================//

let nome1 = new String("Vuvu Féliiix Miiguel João 2005")

// Para me retorna todos os i que tem numa determinada palavra eu uso o: +. Exemplo: /i+/
console.log(nome1.match(/i+/ig))

// Também temos os * ele nos retorna a corespondecia de 0 ou mas de n
let numeros = "1 ,10 ,100 ,1000"
console.log(numeros.match(/10*/ig))

// Também temos o ? ele nos retorna a correspondecia de 0 ou 1
console.log(numeros.match(/10?/ig))