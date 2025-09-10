const soma = (...valores) => {
    const somar = val => {
        let res = 0
        for (element of val) {
            res += element
        }
        return res
    }
    return somar(valores)
}

console.log(soma(12,32,44))

