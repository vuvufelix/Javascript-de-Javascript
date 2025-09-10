class CarroPadrao {
    constructor() {
        if(this.constructor === CarroPadrao) {
            throw new TypeError("Esta classe não pode ser instansiada");
        }
    }
}

class Carro extends CarroPadrao {
    constructor(tipo, estagioTurbo) {
        super()
        
    }
}