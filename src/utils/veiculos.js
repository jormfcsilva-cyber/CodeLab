// Superclasse

class Veiculo {

    constructor(marca, modelo, ano) {

        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    apresentar() {

        return `${this.marca} ${this.modelo} (${this.ano})`;
    }

    ligar() {

        return `${this.marca} ${this.modelo} está ligado.`;
    }
}


// Subclasse Automovel

class Automovel extends Veiculo {

    constructor(marca, modelo, ano, portas) {

        super(marca, modelo, ano);

        this.portas = portas;
    }

    abrirBagageira() {

        return "Bagageira aberta.";
    }
}


// Subclasse Motociclo

class Motociclo extends Veiculo {

    constructor(marca, modelo, ano, cilindrada) {

        super(marca, modelo, ano);

        this.cilindrada = cilindrada;
    }

    verificarCilindrada() {

        return `Cilindrada: ${this.cilindrada} cm³.`;
    }
}


// Subclasse VeiculoEletrico

class VeiculoEletrico extends Veiculo {

    constructor(marca, modelo, ano, bateria) {

        super(marca, modelo, ano);

        this.bateria = bateria;
    }

    carregar() {

        this.bateria = 100;

        return "Carregamento concluído: 100%.";
    }
}


// Exportação das classes

export {
    Veiculo,
    Automovel,
    Motociclo,
    VeiculoEletrico
};