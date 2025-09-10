// As funcões anónimas são funções chamadas em tempo de execução , ela pode ter retorno de valores, pode ter parâmetro.

/*
const f =  function(...valores) {
    let res = 0

    for (const element of valores) {
        res += element
    }

    return res
}

console.log(f(22,11,1))
*/

const f =  new Function("v1", "v2", "v3", "return v1+v2+v3") // Função construtor

console.log(f(10, 5, 15))