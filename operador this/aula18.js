/*
function aluno(nome, nota) {
    // O this.nome é uma variavel, ou seja quando o nome da variavel é igual a do parâmetro agente utiliza o this
    this.nome = nome
    this.nota = nota

    this.dados_anonimo = function() {
        setTimeout(() => {
            console.log(this.nome)
            console.log(this.nota)
        }, 5000)

        setTimeout(function(){
            console.log(this.nome)
            console.log(this.nota)
        }, 5000)

    }
}

const al1 = new aluno("Vuvu Félix Miguel João", 19)

al1.dados_anonimo()

// Obs: Se utilizares o this trabalhe com a arrow function
*/