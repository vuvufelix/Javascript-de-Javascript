const url = document.querySelector("#url")
const btn_url = document.getElementById("btn_url")

btn_url.addEventListener("click", (evento) => {

    // obs: Quando o retorno é void, isso significa que ele não espera nada como entrada

    // Para fazer o redirecionamento para uma outra página ou para uma outra url agente faz o seguinte
    window.location="https://www.google.com.br"
    // O replace em algumas situações ele vai excluir a url corrente do histórico para a url atual
    window.location.replace("https://www.google.com.br")
    // O assign faz exatamente a mesma ação porém ele não remove a url corrente do histórico 
    window.location.assign("https://www.google.com.br")
    //O reload ele recarrega a página, ou seja a sua função é de recarregar a página 
    window.location.reload()

    // Existe também uma forma de navegar no windows que é usando o método historico
    // O back é para voltar na página anterior
    window.history.back()

    // O forward é para ir na página seguinte
    window.history.forward()

    // O length mostra o número de páginas que existe no nosso histórico
    window.history.length

    // O go serve para informar para qual página agente deseja navegar, por exemplo a página 1: go(1)
    window.history.go(1)

    console.log(url.value)

})