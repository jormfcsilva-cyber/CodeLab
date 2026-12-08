// Classe Aluno

class Aluno {

    constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar() {
        return `Olá! Chamo-me ${this.nome} e tenho ${this.idade} anos.`;
    }

}

export default Aluno;