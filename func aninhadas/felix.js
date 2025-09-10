function felix(valor) {
    const el = (elemento) => {
        if(elemento <= 20) {
            let cont = 0
            while(true) {
                if(cont == 10) {
                    return "essa é a contagem " + cont
                }
                cont++
            }
        }
        
    }
    return el(valor)
}

console.log(felix(1))