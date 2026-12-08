
const questionarioVariaveis = [
    {
        id: 1,
        pergunta: "Qual é a finalidade de uma variável?",
        opcoes: [
            "Terminar a execução de um programa.",
            "Armazenar um valor que pode ser utilizado e alterado.",
            "Criar exclusivamente números inteiros.",
            "Eliminar instruções de um algoritmo."
        ],
        correta: 1,
        explicacao:
            "Uma variável permite associar um nome a um valor, que pode ser alterado durante a execução do programa."
    },
    {
        id: 2,
        pergunta: "Qual é o tipo de dados de 12.5 em Python?",
        opcoes: [
            "int",
            "str",
            "float",
            "bool"
        ],
        correta: 2,
        explicacao:
            "O tipo float representa números de vírgula flutuante."
    },
    {
        id: 3,
        pergunta: "Qual é o resultado de int('25')?",
        opcoes: [
            "O número inteiro 25",
            "O texto '25'",
            "O valor False",
            "Um erro de conversão"
        ],
        correta: 0,
        explicacao:
            "A função int() permite converter uma representação textual válida num número inteiro."
    },
    {
        id: 4,
        pergunta: "Qual destes nomes de variável é válido em Python?",
        opcoes: [
            "2notas",
            "nota-final",
            "nota final",
            "nota_final"
        ],
        correta: 3,
        explicacao:
            "Um identificador pode conter letras, algarismos e underscores, mas não pode começar por um algarismo."
    },
    {
        id: 5,
        pergunta: "Qual é o resultado de bool('False') em Python?",
        opcoes: [
            "False",
            "True",
            "0",
            "ValueError"
        ],
        correta: 1,
        explicacao:
            "Uma string não vazia é considerada verdadeira em Python, independentemente do seu conteúdo."
    }
];

export default questionarioVariaveis;
