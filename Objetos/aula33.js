// O método construtor é um método que é automaticamente chamado quando eu instancio um novo objeto dessa classe

/*
class Pessoa {
    constructor() {
        this.nome = "Bruno"
    }
}

let p1 = new Pessoa()
*/
// OBS: Se o nosso construtor não recebe nenhum parâmetro nos também não podemos colocar nada dentro do new Pessoa.

class Pessoa {
    constructor(nome) {
        this.nome = nome
    }

    func_mostrar_nome() {
        console.log(this.nome)
    }
}

const p1 = new Pessoa("Félix")

p1.func_mostrar_nome()


class Ourto {
    constructor() {
        this.pessoa = "vuvu félix"
    }

    func_mostrar_nome() {
        console.log(this.pessoa)
    }
}

const p2 = new Ourto()

p2.func_mostrar_nome()