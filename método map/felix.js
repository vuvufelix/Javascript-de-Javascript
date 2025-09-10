const array = [1,2,3,4,5]

const novoMetodo = elemento => {
    return elemento * 10
}

let valor = array.map(novoMetodo)

console.log(valor)