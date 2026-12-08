// Classe ContaBancaria

class ContaBancaria {

    // Construtor

    constructor(titular, saldo = 0) {

        this.titular = titular;
        this.saldo = saldo;
    }

    // Método para depositar dinheiro

    depositar(valor) {

        if (!this.validarValor(valor)) {
            return {
                sucesso: false,
                mensagem: "Introduz um valor válido e positivo."
            };
        }

        const novoSaldo = Math.round(
            (this.saldo + valor) * 100
        ) / 100;

        if (!Number.isFinite(novoSaldo)) {
            return {
                sucesso: false,
                mensagem: "O valor excede o limite permitido."
            };
        }

        this.saldo = novoSaldo;

        return {
            sucesso: true,
            mensagem: "Depósito efetuado com sucesso."
        };
    }

    // Método para levantar dinheiro

    levantar(valor) {

        if (!this.validarValor(valor)) {
            return {
                sucesso: false,
                mensagem: "Introduz um valor válido e positivo."
            };
        }

        if (valor > this.saldo) {
            return {
                sucesso: false,
                mensagem: "Operação rejeitada: saldo insuficiente."
            };
        }

        this.saldo = Math.round(
            (this.saldo - valor) * 100
        ) / 100;

        return {
            sucesso: true,
            mensagem: "Levantamento efetuado com sucesso."
        };
    }

    // Método para consultar o saldo

    consultarSaldo() {

        return this.saldo;
    }

    // Método auxiliar para validar valores

    validarValor(valor) {

        return (
            Number.isFinite(valor) &&
            valor > 0 &&
            Math.abs(
                valor * 100 - Math.round(valor * 100)
            ) < 0.000001 &&
            Number.isSafeInteger(Math.round(valor * 100))
        );
    }

}

export default ContaBancaria;