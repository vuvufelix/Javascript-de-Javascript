/*
// O stop Propagation é um evento que veio resolver um problema bastante comum. exemplo: Se dentro de um container
tiver várias divs, e esse container eu usar a logica para dar um click e retornar algo, isso afetará também essas 
divs que estão dentro do container. Para resolver este problema agente utiliza o stop Propagation.

Resumindo o stop Propagation para a propagação do evento.
*/
const caixa1 = document.getElementById("caixa1")
const btn_c1 = document.querySelector("#c1")
const cursos =[...document.querySelectorAll(".curso")]

caixa1.addEventListener("click", (evt) => {
    console.log("Clicou")
    console.log(evt)
})

btn_c1.addEventListener("click", (evento) => {
    evento.stopPropagation()
})

cursos.map(elemento => {
    elemento.addEventListener("click", (event) => {
        event.stopPropagation()
    })
})
