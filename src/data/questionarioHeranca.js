const questionarioHeranca = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade da herança na POO?",
        opcoes: [
            "Eliminar todos os construtores.",
            "Reutilizar e especializar atributos e métodos de outras classes.",
            "Impedir a criação de objetos.",
            "Substituir as classes por funções."
        ],
        correta: 1,
        explicacao:
            "A herança permite reutilizar funcionalidades existentes e especializar o comportamento das classes."
    },
    {
        id: 2,
        pergunta: "Como se designa a classe da qual outra classe herda?",
        opcoes: [
            "Instância.",
            "Objeto.",
            "Superclasse.",
            "Atributo."
        ],
        correta: 2,
        explicacao:
            "A superclasse, também denominada classe base, fornece características às subclasses."
    },
    {
        id: 3,
        pergunta: "Qual é a palavra-chave utilizada em JavaScript para estabelecer uma relação de herança?",
        opcoes: [
            "extends",
            "inherits",
            "implements",
            "instanceof"
        ],
        correta: 0,
        explicacao:
            "A palavra-chave extends permite declarar uma classe que herda de outra."
    },
    {
        id: 4,
        pergunta: "Qual é a declaração correta de uma subclasse em Python?",
        opcoes: [
            "class Automovel extends Veiculo:",
            "class Automovel inherits Veiculo:",
            "class Automovel = Veiculo:",
            "class Automovel(Veiculo):"
        ],
        correta: 3,
        explicacao:
            "Em Python, a superclasse é indicada entre parênteses na declaração da subclasse."
    },
    {
        id: 5,
        pergunta: "Qual é a finalidade de super() no construtor de uma subclasse JavaScript?",
        opcoes: [
            "Eliminar os atributos herdados.",
            "Invocar o construtor da superclasse.",
            "Criar uma variável global.",
            "Impedir a criação de instâncias."
        ],
        correta: 1,
        explicacao:
            "super() permite executar o construtor da superclasse e inicializar a parte herdada do objeto."
    },
    {
        id: 6,
        pergunta: "Se Automovel herda de Veiculo, qual destes métodos pode ser herdado?",
        opcoes: [
            "Um método inexistente.",
            "Um método privado declarado com #, para acesso direto na subclasse.",
            "O método público apresentar() da classe Veiculo.",
            "Apenas o construtor de Automovel."
        ],
        correta: 2,
        explicacao:
            "Os métodos públicos da superclasse podem ser utilizados pelas instâncias das subclasses."
    },
    {
        id: 7,
        pergunta: "Qual destes atributos é específico da classe Motociclo no nosso simulador?",
        opcoes: [
            "cilindrada",
            "marca",
            "modelo",
            "ano"
        ],
        correta: 0,
        explicacao:
            "A cilindrada é definida na subclasse Motociclo, enquanto marca, modelo e ano são inicializados pela superclasse."
    },
    {
        id: 8,
        pergunta: "Qual é o resultado de carro instanceof Veiculo, sabendo que carro é uma instância de Automovel e Automovel herda de Veiculo?",
        opcoes: [
            "undefined",
            "null",
            "false",
            "true"
        ],
        correta: 3,
        explicacao:
            "Uma instância de uma subclasse também é uma instância da respetiva superclasse."
    },
    {
        id: 9,
        pergunta: "Como se representa uma relação de herança num diagrama UML?",
        opcoes: [
            "Uma linha tracejada sem direção.",
            "Uma linha contínua com um triângulo vazio apontado para a superclasse.",
            "Uma linha com um círculo preenchido.",
            "Uma seta apontada obrigatoriamente para a subclasse."
        ],
        correta: 1,
        explicacao:
            "A generalização em UML é representada por uma linha contínua com um triângulo vazio apontado para a superclasse."
    },
    {
        id: 10,
        pergunta: "Num projeto PAP de gestão escolar, qual seria uma utilização adequada da herança?",
        opcoes: [
            "Criar uma classe diferente para cada nome de aluno.",
            "Eliminar todos os atributos comuns.",
            "Criar uma classe Pessoa e subclasses Aluno e Professor.",
            "Utilizar apenas variáveis globais."
        ],
        correta: 2,
        explicacao:
            "A classe Pessoa pode reunir características comuns, enquanto Aluno e Professor acrescentam atributos e métodos específicos."
    }
];

export default questionarioHeranca;