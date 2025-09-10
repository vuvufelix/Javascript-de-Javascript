const url = document.querySelector("#url")
const btn_url = document.getElementById("btn_url")

btn_url.addEventListener("click", (evento) => {
    
    window.location = url.value

    // O método replace ele nos redireciona para uma outra página e exclui a url corrente do histórico
    window.location.replace("https://www.facebook.com")

    // O método assign nos redireciona para uma outra página sem excluir a url corrente do histórico
    window.location.assign("https://www.facebook.com")

    // O método reload apenas recarrega na nossa página
    window.location.reload()

    // página seguinte do nosso histórico
    window.history.forward()

    // O método back() que nos leva para a página anterior
    window.history.back()

    // O método length nos retorna a quantidade de histórico que há no nosso navegador
    window.history.length()

    // 
    window.history.go(3)



})