
const questionarioRepeticao = [
    {
        id: 1,
        pergunta: "Qual é a finalidade de uma estrutura de repetição?",
        opcoes: [
            "Declarar variáveis.",
            "Executar uma única instrução.",
            "Executar repetidamente um conjunto de instruções.",
            "Terminar sempre um programa."
        ],
        correta: 2,
        explicacao:
            "Uma estrutura de repetição permite executar um bloco de instruções várias vezes."
    },
    {
        id: 2,
        pergunta: "Quantas iterações executa o ciclo for i in range(1, 6)?",
        opcoes: [
            "5",
            "6",
            "4",
            "7"
        ],
        correta: 0,
        explicacao:
            "A função range(1, 6) gera os valores 1, 2, 3, 4 e 5. O limite superior não é incluído."
    },
    {
        id: 3,
        pergunta: "Quando termina normalmente um ciclo while?",
        opcoes: [
            "Quando a condição é verdadeira.",
            "Quando a variável é declarada.",
            "Após exatamente dez iterações.",
            "Quando a condição se torna falsa."
        ],
        correta: 3,
        explicacao:
            "O ciclo while continua enquanto a condição for verdadeira e termina quando esta se torna falsa, salvo outras interrupções."
    },
    {
        id: 4,
        pergunta: "Qual é a finalidade da instrução break?",
        opcoes: [
            "Reiniciar o programa.",
            "Terminar imediatamente o ciclo atual.",
            "Ignorar apenas a iteração atual.",
            "Incrementar o contador."
        ],
        correta: 1,
        explicacao:
            "A instrução break interrompe imediatamente o ciclo em que é executada."
    },
    {
        id: 5,
        pergunta: "O que pode provocar um ciclo infinito?",
        opcoes: [
            "Uma condição que permanece sempre verdadeira, sem interrupção do ciclo.",
            "A utilização de print().",
            "A declaração de uma variável inteira.",
            "A utilização de range(1, 5)."
        ],
        correta: 0,
        explicacao:
            "Se a condição permanecer verdadeira e não existir um mecanismo de saída, o ciclo poderá executar indefinidamente."
    }
];

export default questionarioRepeticao;
