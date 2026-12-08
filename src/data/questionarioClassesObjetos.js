const questionarioClassesObjetos = [
    {
        id: 1,
        pergunta: "O que é uma classe em POO?",
        opcoes: [
            "Uma variável numérica.",
            "Um modelo para a criação de objetos.",
            "Uma estrutura de repetição.",
            "Uma lista de números."
        ],
        correta: 1,
        explicacao:
            "Uma classe define os atributos e os métodos dos objetos que serão criados a partir dela."
    },
    {
        id: 2,
        pergunta: "O que é um objeto?",
        opcoes: [
            "Uma linguagem de programação.",
            "Uma função sem parâmetros.",
            "Uma instância de uma classe.",
            "Uma estrutura de decisão."
        ],
        correta: 2,
        explicacao:
            "Um objeto é uma instância concreta de uma classe, com o seu próprio estado."
    },
    {
        id: 3,
        pergunta: "Qual é a palavra-chave utilizada para definir uma classe em Python?",
        opcoes: [
            "class",
            "object",
            "def",
            "new"
        ],
        correta: 0,
        explicacao:
            "A palavra-chave class permite definir uma classe em Python."
    },
    {
        id: 4,
        pergunta: "Qual é a finalidade do método __init__() em Python?",
        opcoes: [
            "Eliminar uma classe.",
            "Ordenar os objetos.",
            "Terminar a aplicação.",
            "Inicializar os atributos de uma instância."
        ],
        correta: 3,
        explicacao:
            "O método __init__() é executado durante a instanciação e permite inicializar os atributos do objeto."
    },
    {
        id: 5,
        pergunta: "O que representa self num método de uma classe Python?",
        opcoes: [
            "A classe principal da aplicação.",
            "A referência à instância atual.",
            "Uma variável global.",
            "O nome do método."
        ],
        correta: 1,
        explicacao:
            "self permite aceder aos atributos e métodos da instância atual."
    },
    {
        id: 6,
        pergunta: "Qual das instruções cria corretamente um objeto da classe Aluno em Python?",
        opcoes: [
            "class aluno1 = Aluno",
            "def Aluno('Ana', 17)",
            "aluno1 = Aluno('Ana', 17)",
            "Aluno = class aluno1"
        ],
        correta: 2,
        explicacao:
            "A chamada Aluno('Ana', 17) cria uma instância da classe Aluno."
    },
    {
        id: 7,
        pergunta: "O que representam nome e idade na classe Aluno?",
        opcoes: [
            "Atributos.",
            "Métodos.",
            "Classes derivadas.",
            "Operadores."
        ],
        correta: 0,
        explicacao:
            "Os atributos armazenam os dados que caracterizam o estado de um objeto."
    },
    {
        id: 8,
        pergunta: "O que representa apresentar() na classe Aluno?",
        opcoes: [
            "Um atributo numérico.",
            "Uma nova classe.",
            "Uma constante.",
            "Um método."
        ],
        correta: 3,
        explicacao:
            "Um método define um comportamento ou uma operação que pode ser executada por um objeto."
    },
    {
        id: 9,
        pergunta: "Podemos criar vários objetos a partir da mesma classe?",
        opcoes: [
            "Não, uma classe permite apenas um objeto.",
            "Sim, cada objeto pode ter o seu próprio estado.",
            "Apenas quando os atributos são iguais.",
            "Apenas quando a classe não tem métodos."
        ],
        correta: 1,
        explicacao:
            "Uma classe pode servir de modelo para criar múltiplas instâncias independentes."
    },
    {
        id: 10,
        pergunta: "Qual é a finalidade de um diagrama de classes UML?",
        opcoes: [
            "Executar diretamente o código Python.",
            "Substituir o sistema operativo.",
            "Representar a estrutura das classes de um sistema.",
            "Calcular a velocidade de execução."
        ],
        correta: 2,
        explicacao:
            "Um diagrama de classes UML permite representar classes, atributos, métodos e relações, facilitando a modelação de sistemas."
    }
];

export default questionarioClassesObjetos;