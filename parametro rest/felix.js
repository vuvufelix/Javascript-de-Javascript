function soma(...valores) {
    let res = 0
    for(elemento of valores) {
        res += elemento
    }

    console.log(res)
}

soma(21, 22, 33, 55)