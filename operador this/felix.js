function aluno(nome, nota) {

    this.nome = nome
    this.nota = nota

    this.dados_anonimos = () => {
        setTimeout(() => {
            console.log(this.nome)
            console.log(this.nota)        
        }, 5000)
    }

    console.log(this.nome)
    console.log(this.nota)
}

const al1 = new aluno("vuvu félix", 20)
const al2 = new aluno("nzuzi teresa", 19)

al2.dados_anonimos()
