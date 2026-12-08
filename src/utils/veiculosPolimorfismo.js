import {
    Automovel,
    Motociclo,
    VeiculoEletrico
} from "./veiculos";


// Redefinição do método ligar() — Automóvel

class AutomovelPolimorfico extends Automovel {

    ligar() {

        return `Motor de combustão do ${this.marca} ${this.modelo} ligado.`;
    }
}


// Redefinição do método ligar() — Motociclo

class MotocicloPolimorfico extends Motociclo {

    ligar() {

        return `Motor do motociclo ${this.marca} ${this.modelo} ligado.`;
    }
}


// Redefinição do método ligar() — Veículo elétrico

class EletricoPolimorfico extends VeiculoEletrico {

    ligar() {

        return `Sistema elétrico do ${this.marca} ${this.modelo} ativado silenciosamente.`;
    }
}


// Criar uma frota de veículos

function criarFrota() {

    return [

        new AutomovelPolimorfico(
            "Audi", "A3", 2018, 5
        ),

        new MotocicloPolimorfico(
            "Honda", "VFR 750", 1997, 750
        ),

        new EletricoPolimorfico(
            "Tesla", "Model 3", 2019, 80
        )

    ];
}


// Exportação

export {
    AutomovelPolimorfico,
    MotocicloPolimorfico,
    EletricoPolimorfico,
    criarFrota
};