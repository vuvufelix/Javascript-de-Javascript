const nome = Symbol("nome")
const numero = Symbol("numero")
const corUniforme = Symbol("corUniforme")

// se eu utilizar o [propriedade] em alguma propriedade agente consegue associar o simbol com a propriedade
/*
Exemplo: 
            const nome = Symbol("nome")
            
            const jogador = {
                [nome]: "felix"
            }

            para acessar o valor da propriedade agente usa o -> jogador[nome]
*/

const jogador = { 
    [nome]: "j1",
    [numero]: 10,
    [corUniforme]: "Amarelo"
}

for(p in jogador) {
    console.log(jogador[p])
}

console.log(jogador[nome])
console.log(jogador[numero])
console.log(jogador[corUniforme])