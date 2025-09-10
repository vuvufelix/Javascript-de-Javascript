// Usando o SessionStorage quando agente fechar o brawzer todas as informações são deletadas.
// Usando o LocalStorage quando agente fechar o brawzer todas as informações são guardadas no brawzer do usuário.

const f_texto = document.querySelector("#f_texto")
const p_texto = document.querySelector("#p_texto")
const btn_texto = document.querySelector("#btn_texto")

btn_texto.addEventListener("click", (evento) => {

})

let num = 10
let curso = "JavaScript"

// Para definir o valor da chave
localStorage.setItem("nome", "Félix")
localStorage.setItem("canal", "CFB Cursos")
localStorage.setItem("curso", curso)
 
// Para pegar o valor da chave
alert(localStorage.getItem("nome"))
alert(localStorage.getItem("canal"))
alert(localStorage.getItem("curso"))

// Para remover tudo do brawzer
localStorage.clear()

// Vai me retornar o nome da chave que está na posição 0
alert(localStorage.key(0))

// Nos retorna o tamanho do localStorage
alert(localStorage.length)