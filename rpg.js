function Classes(nome, raca, funcao, resistencia, mana) {
    this.nome = nome;
    this.raca = raca;
    this.funcao = funcao;
    this.resistencia = resistencia;
    this.mana = mana;
}

function Tanque(nome) {
    Classes.call(this, nome, 'Ogro', 'Tanque', 7000, 100);

    this.getMana = function () {
        if (this.mana < 700) {
            console.log(`${nome} é fraco de mana`)
        } else {
            console.log(`${nome} é forte de mana`)
        }
    }

    this.getRES = function () {
        if (this.resistencia < 1000) {
            console.log(`${nome} é fraco de resistência`)
        } else {
            console.log(`${nome} é forte`)
        }
    }
}

function Mago(nome) {
    Classes.call(this, nome, 'Valeriano', 'Mago', 980, 5000);

    this.getMana = function () {
        if (this.mana < 700) {
            console.log(`${nome} é fraco de mana`)
        } else {
            console.log(`${nome} é forte de mana`)
        }
    }

    this.getRES = function () {
        if (this.resistencia < 1000) {
            console.log(`${nome} é fraco de resistência`)
        } else {
            console.log(`${nome} é forte`)
        }
    }
}

const tanque1 = new Tanque('Ralph');
const mago1 = new Mago('Morpheus')

console.log(tanque1)
console.log(tanque1.getMana())
console.log(tanque1.getRES())

console.log(mago1)
console.log(mago1.getMana())
console.log(mago1.getRES())