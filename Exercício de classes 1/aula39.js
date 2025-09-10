const f_tipoMilitar = document.querySelector("#f_tipoMilitar")
const f_tipoNormal = document.querySelector("#f_tipoNormal")

const f_blindagem = document.querySelector("#f_blindagem")
const f_municao = document.querySelector("#f_municao")
const carros = document.querySelector("#carros")
const btn_addCarro = document.querySelector("#btn_addCarro")

const f_nome = document.querySelector("#f_nome")
const f_portas = document.querySelector("#f_portas")

let a_carros = []

const removerCarros = (quem) => {
    a_carros = a_carros.filter(elemento => {
        return elemento.nome != quem
    })
}

f_tipoMilitar.addEventListener("click", (evento) => {
    f_nome.value = ""
    f_portas.value = 0
    f_blindagem.value = 0 
    f_municao.value = 0
    f_blindagem.removeAttribute("disabled")
    f_municao.removeAttribute("disabled")
})

f_tipoNormal.addEventListener("click", (evento) => {
    f_nome.value = ""
    f_portas.value = 0
    f_blindagem.value = 0
    f_municao.value = 0
    f_blindagem.setAttribute("disabled", "disabled")
    f_municao.setAttribute("disabled", "disabled")
})

const gerenciarExibicaoCarros = () => {
    carros.innerHTML = ""
    a_carros.forEach((c) => {
        const div = document.createElement("div")
        const btn = document.createElement("button")
        btn.textContent = "Remover"
        btn.addEventListener("click", (evento) => {
            const quemRemover = evento.target.parentNode.dataset.nome
            removerCarros(quemRemover)
            gerenciarExibicaoCarros()
        })
        div.setAttribute("class", "carro")
        div.setAttribute("data-nome", c.nome)
        div.innerHTML = `Nome: ${c.nome} <br/>`
        div.innerHTML += `Portas:  ${c.portas} <br/>`
        div.innerHTML += `Blindagem: ${c.blindagem} <br/>`
        div.innerHTML += `Munição:  ${c.municao} <br/>`
        div.innerHTML += `Cor:  ${c.cor}`
       
        carros.appendChild(div)
        div.appendChild(btn)

    })
}

btn_addCarro.addEventListener("click", () => {
    if(f_tipoNormal.checked) {
        const c = new Carro(f_nome.value, f_portas.value)
        a_carros.push(c)
    } else {
        const c = new Militar(f_nome.value, f_portas.value, f_blindagem.value, f_municao.value)
        a_carros.push(c)
    }
    gerenciarExibicaoCarros()
})

class Carro { // classe pai / Base
    constructor(nome, portas) {
        this.nome = nome
        this.portas = portas
        this.ligado = false
        this.vel = 0
        this.cor = undefined
    }

    ligados() {
        this.ligado = true
    }

    desligado() {
        this.ligado = false
    }

    setCor(cor) {
        this.cor = cor
    }

}

class Militar extends Carro {
    constructor(nome, portas, blindagem, municao) { // Classe filho
        super(nome, portas)
        this.blindagem = blindagem
        this.municao = municao
        this.setCor("Verde")
    }

    atirar = function() {
        if(this.municao > 0) {
            this.municao --
        }
    }
}