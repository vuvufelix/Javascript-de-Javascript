/*
// Obs: Se trabalharmos com o class agente utiliza função anõnima exemplo: 
// 
//      getNome() {

        }

    Se trabalharmos com funcões agente utiliza func anônima de outra maneira exemplo:

        this.getNome = function() {
        
        }

    OU

        this.getNome = () => {
            
        }
 */

function Pessoa(pnome, pidade) {

    this.nome = pnome
    this.idade = pidade

    this.getNome = function() {
        return this.nome
    }

    this.getIdade = function() {
        return this.idade
    }

    this.setNome = function(nome) {
        this.nome = nome
    }

    this.setIdade = function(idade) {
        this.idade = idade
    }

    this.info = function() {
        console.log(`Nome: ${this.nome}`)
        console.log(`Idade: ${this.idade}`)
        console.log(`....................`)
    }
}

let pessoa = []

const btn_add = document.querySelector("#btn_add")
const idade = document.querySelector("#f_idade")
const nome = document.querySelector("#f_nome")
const res = document.querySelector(".res")

const addPessoa = () => {
    return pessoa.forEach(el => {
        const div1 = document.createElement("div")
        const div2 = document.createElement("div")
        
        div1.setAttribute("class", "pessoa")
        div2.setAttribute("class", "idade")

        div1.textContent = `Nome: ${el.getNome()}`
        div2.textContent = `Idade: ${el.getIdade()}`

        res.appendChild(div1)
        res.appendChild(div2)
    })
}

btn_add.addEventListener("click", () => {
    const p = new Pessoa(nome.value, idade.value)
    pessoa.push(p)
    nome.value = ""
    idade.value = ""
    nome.focus()
    addPessoa()
})