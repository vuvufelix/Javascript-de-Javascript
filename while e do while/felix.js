const nome = "feliz"

while(nome == "feliz") {
    console.log("Ezecutando a instrução no loop while")
    break
}

let outroNome = 10

do {

    console.log(`Execução ${outroNome}`)

    if(outroNome == 5) {
        break
    }

    outroNome++
} while(outroNome < 10)