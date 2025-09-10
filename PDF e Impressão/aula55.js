const btn_imp = document.getElementById("btn_imp")

btn_imp.addEventListener("click", (evento) => {

    // Para imprimir agente usa o window.print()
    //window.print()

    const conteudo = document.getElementById("tabela").innerHTML
    let estilo = "<style>"
    estilo += "table {width: 100%; font: 25px Calibri;}"
    estilo += "table, th, td, {border: 2px solid #888; border-collapse: collapse"
    estilo += "padding: 4px 8px; text-align: center}"
    estilo += "</style>"

    // O window.open Cria uma nova janela
    // O window.close() serve para fechar a minha janela
    const win = window.open("", "", "height=700, width:700")
    // O writeIn nos permite escrever nesta nova janela
    win.document.writeln("<html><head>")
    win.document.writeln("<title>CFB Cursos</title>")
    win.document.writeln(estilo)
    win.document.writeln("</head>")
    win.document.writeln("<body>")
    win.document.writeln(conteudo)
    win.document.writeln("</body></html>")
    win.print()
})