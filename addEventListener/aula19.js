const caixa1 = document.getElementById("caixa1")
const caixa2 = document.getElementById("caixa2")
const btn = document.getElementById("btn_copiar")
const btn_voltar = document.getElementById("btn_voltar")

const todosCursos = [...document.querySelectorAll(".curso")]

todosCursos.map(el => {
    el.addEventListener("click", (evt)=> {
        const curso = evt.target
        curso.classList.toggle("selecionado")
    })
})

btn.addEventListener("click", ()=> {
    const cursosSelecionados =[...document.querySelectorAll(".selecionado")]
    cursosSelecionados.map(el  => {
        caixa2.appendChild(el)
    })
})

btn_voltar.addEventListener("click", () => {
    let encontrar = []
    for(let i = 0; i < caixa2.children.length; i++) {
        if(caixa2.children[i].className == "curso c1") {
            encontrar.push(caixa2.children[i])
            caixa2.children[i].remove()
        }
    }

    encontrar.map(elemento => {
        caixa1.appendChild(elemento)
    })
})