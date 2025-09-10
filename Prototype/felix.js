const Nave = function(energia) {
    this.energia = energia
    this.disparo = 10
}

const n1 = new Nave(100)

Nave.prototype.vidas = 4

Nave.prototype.disparar = function() {
    if(this.disparo > 0) {
        this.disparo--
    }
}

n1.disparar()
n1.disparar()
n1.disparar()

console.log(n1.energia)
console.log(n1.disparo)
console.log(n1.vidas)