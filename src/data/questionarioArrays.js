const questionarioArrays = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade de um array?",
        opcoes: [
            "Executar exclusivamente operações matemáticas.",
            "Armazenar uma coleção de elementos.",
            "Substituir todas as funções.",
            "Impedir a utilização de variáveis."
        ],
        correta: 1,
        explicacao:
            "Um array permite armazenar e manipular uma coleção de elementos."
    },
    {
        id: 2,
        pergunta: "Qual é o índice do primeiro elemento de uma lista em Python?",
        opcoes: [
            "1",
            "-1",
            "0",
            "2"
        ],
        correta: 2,
        explicacao:
            "Em Python e JavaScript, os índices começam em 0."
    },
    {
        id: 3,
        pergunta: "Qual é o resultado de len([35, 12, 48, 7, 23]) em Python?",
        opcoes: [
            "5",
            "4",
            "125",
            "48"
        ],
        correta: 0,
        explicacao:
            "A função len() devolve o número de elementos da lista."
    },
    {
        id: 4,
        pergunta: "Considerando numeros = [35, 12, 48, 7, 23], qual é o valor de numeros[2]?",
        opcoes: [
            "35",
            "12",
            "7",
            "48"
        ],
        correta: 3,
        explicacao:
            "O índice 2 corresponde ao terceiro elemento da lista, cujo valor é 48."
    },
    {
        id: 5,
        pergunta: "Qual é o método utilizado em Python para adicionar um elemento ao final de uma lista?",
        opcoes: [
            "remove()",
            "append()",
            "sort()",
            "pop()"
        ],
        correta: 1,
        explicacao:
            "O método append() adiciona um novo elemento ao final da lista."
    },
    {
        id: 6,
        pergunta: "O que acontece ao executar numeros.pop(1) numa lista Python?",
        opcoes: [
            "É removido o primeiro elemento.",
            "É adicionado o valor 1.",
            "É removido o elemento de índice 1.",
            "Todos os elementos são eliminados."
        ],
        correta: 2,
        explicacao:
            "O método pop(1) remove e devolve o elemento de índice 1, ou seja, o segundo elemento."
    },
    {
        id: 7,
        pergunta: "Qual das seguintes instruções permite percorrer diretamente os elementos de uma lista em Python?",
        opcoes: [
            "for numero in numeros:",
            "if numero in numeros:",
            "def numeros():",
            "return numeros"
        ],
        correta: 0,
        explicacao:
            "O ciclo for permite percorrer os elementos de uma lista, um de cada vez."
    },
    {
        id: 8,
        pergunta: "Qual é a média dos valores da lista [35, 12, 48, 7, 23]?",
        opcoes: [
            "125",
            "48",
            "23",
            "25"
        ],
        correta: 3,
        explicacao:
            "A média é calculada dividindo a soma dos elementos (125) pelo número de elementos (5)."
    },
    {
        id: 9,
        pergunta: "Como funciona o algoritmo Bubble Sort?",
        opcoes: [
            "Elimina os elementos repetidos.",
            "Compara elementos adjacentes e troca-os quando estão fora de ordem.",
            "Seleciona elementos aleatoriamente.",
            "Divide todos os elementos por dois."
        ],
        correta: 1,
        explicacao:
            "O Bubble Sort compara elementos adjacentes e efetua trocas sucessivas até ordenar a lista."
    },
    {
        id: 10,
        pergunta: "Ao ordenar uma lista por ordem crescente com Bubble Sort, o que acontece quando são comparados os valores 48 e 7?",
        opcoes: [
            "Os valores são eliminados.",
            "Não é efetuada nenhuma troca.",
            "Os valores são trocados, ficando 7 antes de 48.",
            "Os dois valores são somados."
        ],
        correta: 2,
        explicacao:
            "Como 48 é superior a 7, os elementos devem trocar de posição para obter uma ordenação crescente."
    }
];

export default questionarioArrays;