let valores = [1,2]

const op = [
    (val) => {
        let res = 0
        for (const element of val) {
            res += element
        }
        return res
    },
    (val) => {
        let res = 1
        for (const element of val) {
            res *= element
        }
        return res
    },
    (val) => {
        for (const element of val) {
           console.log(element)
        }
    }
]

op[2](valores)