// Classe ContaEncapsulada
// Demonstração de atributos privados em JavaScript

class ContaEncapsulada {

    // Atributos privados

    #titular;
    #saldo;

    // Construtor

    constructor(titular, saldo = 0) {

        if (
            typeof titular !== "string" ||
            titular.trim() === ""
        ) {
            throw new Error("Titular inválido.");
        }

        if (
            saldo !== 0 &&
            !this.#validarValor(saldo)
        ) {
            throw new Error("Saldo inicial inválido.");
        }

        this.#titular = titular.trim();
        this.#saldo = saldo;
    }

    // Método público para consultar o titular

    consultarTitular() {

        return this.#titular;
    }

    // Método público para consultar o saldo

    consultarSaldo() {

        return this.#saldo;
    }

    // Método público para depositar dinheiro

    depositar(valor) {

        if (!this.#validarValor(valor)) {

            return {
                sucesso: false,
                mensagem: "Introduz um valor válido e positivo."
            };
        }

        const novoSaldoCentimos =
            Math.round(this.#saldo * 100) +
            Math.round(valor * 100);

        if (!Number.isSafeInteger(novoSaldoCentimos)) {

            return {
                sucesso: false,
                mensagem: "O valor excede o limite permitido."
            };
        }

        this.#saldo = novoSaldoCentimos / 100;

        return {
            sucesso: true,
            mensagem: "Depósito efetuado com sucesso."
        };
    }

    // Método público para levantar dinheiro

    levantar(valor) {

        if (!this.#validarValor(valor)) {

            return {
                sucesso: false,
                mensagem: "Introduz um valor válido e positivo."
            };
        }

        const valorCentimos = Math.round(valor * 100);

        const saldoCentimos = Math.round(this.#saldo * 100);

        if (valorCentimos > saldoCentimos) {

            return {
                sucesso: false,
                mensagem: "Operação rejeitada: saldo insuficiente."
            };
        }

        this.#saldo =
            (saldoCentimos - valorCentimos) / 100;

        return {
            sucesso: true,
            mensagem: "Levantamento efetuado com sucesso."
        };
    }

    // Método privado para validar valores

    #validarValor(valor) {

        return (
            Number.isFinite(valor) &&
            valor > 0 &&
            Math.round(valor * 100) > 0 &&
            Math.abs(
                valor * 100 - Math.round(valor * 100)
            ) < 0.000001 &&
            Number.isSafeInteger(Math.round(valor * 100))
        );
    }

}

export default ContaEncapsulada;