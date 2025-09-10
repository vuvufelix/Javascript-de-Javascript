import { contatos } from "./bancoContatos";

let contato = {
    getTodosContatos: function() {
        return contatos
    },
    getContato: function(i_cont) {
        return contatos[i_cont]
    },
    addContato: function(novoContato, destinoDom) {

        novoContato.forEach(cont => {
            const div = document.createElement("div")
            div.setAttribute("class", "contato")
            const p_nome = document.createElement("p")
            p_nome.innerHTML = cont.nome

            const p_telefone = document.createElement("p")
            p_telefone.innerHTML = cont.telefone

            const p_email = document.createElement("p")
            p_email.innerHTML = cont.email

            div.appendChild(p_nome)
            div.appendChild(p_telefone)
            div.appendChild(p_email)

            destinoDom.appendChild(div)
        })
        
    }
}

export default contato