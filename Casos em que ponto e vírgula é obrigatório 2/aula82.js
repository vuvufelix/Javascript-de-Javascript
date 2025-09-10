// Em for ou em qualquer outro loop que agente utilizar caso ele não tenha
//  um bloco de comandos o ponto e vírgula será uma situação obrigatória

// Quando eu tenho mais de uma instrução na mesma linha eu uso ponto e vírgula

let i = null;  i=0

console.log(i)

// É obrigatório o uso de ponto e vírgula sempre que a próxima linha começar com [] ou ()

let canal = "CFB Cursos";

["J", "a", "v", "a", "s", "c", "r", "i", "p", "t"].forEach(l => {
    console.log(l)
});

//===================

let n1 = [1,2]
let n2 = [3,4];

[n1, n2].map(v => {
    console.log(v)
})

//=============

let n = null;
(n=10)

console.log(n)

//===============

let numeros = [10,20,30,40];

[m1, m2, m3, m4] = numeros

console.log(m1)
console.log(m2)
console.log(m3)
console.log(m4)