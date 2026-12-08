
const questionarioDecisao = [
    {
        id: 1,
        pergunta: "Qual é a finalidade de uma estrutura de decisão?",
        opcoes: [
            "Repetir instruções indefinidamente.",
            "Executar instruções em função de uma condição.",
            "Declarar exclusivamente variáveis.",
            "Armazenar ficheiros."
        ],
        correta: 1,
        explicacao:
            "Uma estrutura de decisão permite selecionar as instruções a executar com base no resultado de uma condição."
    },
    {
        id: 2,
        pergunta: "Qual é o operador de comparação de igualdade em Python?",
        opcoes: [
            "=",
            "!=",
            "==",
            ">="
        ],
        correta: 2,
        explicacao:
            "O operador == compara dois valores. O operador = efetua uma atribuição."
    },
    {
        id: 3,
        pergunta: "Qual é o resultado da expressão 15 >= 10?",
        opcoes: [
            "True",
            "False",
            "15",
            "Erro"
        ],
        correta: 0,
        explicacao:
            "A expressão é verdadeira porque 15 é superior a 10."
    },
    {
        id: 4,
        pergunta: "Qual é a instrução utilizada para testar uma condição alternativa em Python?",
        opcoes: [
            "switch",
            "while",
            "for",
            "elif"
        ],
        correta: 3,
        explicacao:
            "A instrução elif permite testar uma condição alternativa quando as condições anteriores são falsas."
    },
    {
        id: 5,
        pergunta: "Quando é verdadeira uma expressão com o operador and?",
        opcoes: [
            "Quando pelo menos uma condição é verdadeira.",
            "Quando ambas as condições são verdadeiras.",
            "Quando ambas as condições são falsas.",
            "Em todas as situações."
        ],
        correta: 1,
        explicacao:
            "O operador lógico and exige que ambas as condições sejam verdadeiras."
    }
];

export default questionarioDecisao;
