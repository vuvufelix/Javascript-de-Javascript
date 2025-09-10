import contato from "./contatos";
import { contatos } from "./bancoContatos";

const listaContatos = document.querySelector("#listaContatos")
const btn_gravar = document.querySelector("#btn_gravar")

btn_gravar.addEventListener("click", (evento) => {

    const cont = {
        nome: document.getElementById("f_nome").value,
        telefone: document.getElementById("f_telefone").value,
        email: document.getElementById("f_email").value
    }

    contatos.push(cont)

    contato.addContato(contatos, listaContatos)
})