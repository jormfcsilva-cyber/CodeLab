
const questionarioFuncoes = [
    {
        id: 1,
        pergunta: "Qual é uma das principais vantagens da utilização de funções?",
        opcoes: [
            "Eliminar todas as variáveis.",
            "Permitir a reutilização de código.",
            "Impedir a utilização de ciclos.",
            "Aumentar obrigatoriamente o tamanho do programa."
        ],
        correta: 1,
        explicacao:
            "As funções permitem organizar e reutilizar código, evitando a repetição desnecessária de instruções."
    },
    {
        id: 2,
        pergunta: "Qual é a palavra reservada utilizada para definir uma função em Python?",
        opcoes: [
            "function",
            "return",
            "def",
            "class"
        ],
        correta: 2,
        explicacao:
            "Em Python, a palavra reservada def é utilizada para definir funções."
    },
    {
        id: 3,
        pergunta: "Qual é a finalidade da instrução return?",
        opcoes: [
            "Devolver um valor ao código que chamou a função.",
            "Repetir uma instrução.",
            "Declarar uma variável global.",
            "Apresentar sempre um valor no ecrã."
        ],
        correta: 0,
        explicacao:
            "A instrução return termina a execução da função e permite devolver um resultado."
    },
    {
        id: 4,
        pergunta: "Na chamada somar(5, 3), o que representam os valores 5 e 3?",
        opcoes: [
            "Operadores.",
            "Variáveis globais.",
            "Palavras reservadas.",
            "Argumentos."
        ],
        correta: 3,
        explicacao:
            "Os argumentos são os valores fornecidos à função no momento da sua chamada."
    },
    {
        id: 5,
        pergunta: "O que caracteriza uma variável local?",
        opcoes: [
            "Pode ser utilizada em qualquer programa.",
            "Pertence ao âmbito local da função.",
            "Tem obrigatoriamente um valor inteiro.",
            "Nunca pode ser alterada."
        ],
        correta: 1,
        explicacao:
            "Uma variável local pertence ao âmbito da função e não está diretamente disponível fora desse âmbito."
    }
];

export default questionarioFuncoes;
