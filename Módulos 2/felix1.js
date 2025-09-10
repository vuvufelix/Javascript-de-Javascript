import nome from "./felix"
import { array_num } from "./felix"

array_num = array_num.filter(num => {
    if(num % 2 == 0) {
        return console.log(num)
    }
})

console.log(nome("Fidelcio miguel"))