const objetos = document.getElementById("objetos")

const computador = {
    cpu: "i9",
    ram: "64gb",
    hd: "2tb",
    info: function() {
        console.log("CPU " + this.cpu)
        console.log("RAM " + this.ram)
        console.log("HD " + this.hd)
    }
}

computador["monitor"] = "22pol"

// Para deletar um método específico no array agente utiliza 
delete(computador.hd)

// Se eu quiser clonar um objeto eu faço o seguinte

const c1 = Object.assign({}, computador)
c1.info()

// (Mesclagem) Para juntar os métodos de cada objtos em um único objeto agente faz o seguinte
const o1 = {
    obj: "1"
}

const o2 = {
    obj: "2"
}

const o3 = {
    obj: "3"
}

const o4 = Object.assign(o1, o2, o3)

console.log(o4)

const computadores = [
    {
        cpu: "i9",
        ram: "64gb",
        hd: "2tb"
    },
    {
        cpu: "i7",
        ram: "32gb",
        hd: "2tb"
    },
    {
        cpu: "i5",
        ram: "16gb",
        hd: "1tb"
    }
]

computadores.forEach(c => {

    const div = document.createElement("div")
    div.setAttribute("class", "computador")
    div.innerHTML = c.cpu + " <br/> " + c.ram + " <br/> " + c.hd
    objetos.appendChild(div)
})