const variavel = (a, b)=> {
    const soma = a+b
    if(soma > 10) { 
        let res = soma * 2
        console.log("dentro do if" + soma + " resultado " + res)
        return res
    }

    console.log("valor dentro do bloco if na função variavel" + res)
}

console.log(variavel(9, 1))