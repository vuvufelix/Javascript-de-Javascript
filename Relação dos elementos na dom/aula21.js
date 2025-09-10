const caixa1 = document.getElementById("caixa1")
const btn_c1 = [...document.querySelectorAll(".curso")]

console.log(caixa1.firstElementChild)
console.log(caixa1.lastElementChild)
console.log(caixa1.children)
//console.log(document.getRootNode())
console.log(btn_c1[0].ownerDocument)
console.log(btn_c1[0].getRootNode())