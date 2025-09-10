const pessoa = {
    nome: "Félix",
    canal: "CFB Cursos",
    curso: "JavaScript",
    aulas: {
        aula01: "Introdução",
        aula02: "Variaveis",
        aula03: "Condicionais"
    }
}

const s_json = JSON.stringify(pessoa)

const string_pessoa = JSON.parse(s_json)

console.log(s_json)
console.log(string_pessoa)
console.log(pessoa.nome)