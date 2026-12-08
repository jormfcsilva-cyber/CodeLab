const questionarioAtributosMetodos = [
    {
        id: 1,
        pergunta: "O que representam os atributos de um objeto?",
        opcoes: [
            "As operações que o objeto pode executar.",
            "Os dados que caracterizam o seu estado.",
            "As classes que o objeto pode criar.",
            "As instruções de repetição."
        ],
        correta: 1,
        explicacao:
            "Os atributos armazenam os dados que caracterizam o estado de um objeto."
    },
    {
        id: 2,
        pergunta: "Qual é a principal finalidade dos métodos?",
        opcoes: [
            "Eliminar todos os atributos.",
            "Substituir as classes.",
            "Definir operações e comportamentos dos objetos.",
            "Criar exclusivamente variáveis globais."
        ],
        correta: 2,
        explicacao:
            "Os métodos definem as operações que os objetos podem executar."
    },
    {
        id: 3,
        pergunta: "Na classe ContaBancaria, qual dos seguintes elementos é um atributo?",
        opcoes: [
            "saldo",
            "depositar()",
            "levantar()",
            "consultarSaldo()"
        ],
        correta: 0,
        explicacao:
            "O atributo saldo armazena o valor monetário disponível na conta."
    },
    {
        id: 4,
        pergunta: "O que representa valor no método depositar(valor)?",
        opcoes: [
            "O nome da classe.",
            "Uma instância.",
            "Um atributo obrigatório da classe.",
            "Um parâmetro do método."
        ],
        correta: 3,
        explicacao:
            "O parâmetro valor permite indicar a quantia que será depositada."
    },
    {
        id: 5,
        pergunta: "Uma conta tem um saldo de 1000 €. Após um depósito de 250 €, qual será o novo saldo?",
        opcoes: [
            "750 €",
            "1250 €",
            "1000 €",
            "250 €"
        ],
        correta: 1,
        explicacao:
            "O método depositar() acrescenta o valor do depósito ao saldo atual."
    },
    {
        id: 6,
        pergunta: "Uma conta tem 500 €. O que deverá acontecer ao tentar levantar 800 €?",
        opcoes: [
            "O saldo passa para -300 €.",
            "O saldo passa para 800 €.",
            "A operação é rejeitada e o saldo mantém-se.",
            "A conta é eliminada."
        ],
        correta: 2,
        explicacao:
            "A validação impede levantamentos superiores ao saldo disponível."
    },
    {
        id: 7,
        pergunta: "Qual é a finalidade do método consultarSaldo()?",
        opcoes: [
            "Devolver o saldo atual da conta.",
            "Alterar o titular da conta.",
            "Eliminar o histórico de operações.",
            "Efetuar automaticamente um depósito."
        ],
        correta: 0,
        explicacao:
            "O método consultarSaldo() devolve o valor do saldo sem alterar o estado do objeto."
    },
    {
        id: 8,
        pergunta: "Qual das seguintes operações altera o estado de uma conta bancária, quando executada com sucesso?",
        opcoes: [
            "Consultar o saldo.",
            "Visualizar o titular.",
            "Ler o histórico.",
            "Efetuar um depósito."
        ],
        correta: 3,
        explicacao:
            "Um depósito altera o valor do atributo saldo e, consequentemente, o estado do objeto."
    },
    {
        id: 9,
        pergunta: "Por que razão devemos validar os valores recebidos pelos métodos?",
        opcoes: [
            "Para impedir a criação de objetos.",
            "Para evitar operações inválidas e preservar a consistência dos dados.",
            "Para eliminar os parâmetros.",
            "Para impedir a utilização de atributos."
        ],
        correta: 1,
        explicacao:
            "A validação ajuda a garantir que os objetos mantêm estados coerentes com as regras da aplicação."
    },
    {
        id: 10,
        pergunta: "Qual é o risco de permitir a alteração direta de um atributo público como saldo?",
        opcoes: [
            "A classe deixa de possuir métodos.",
            "O objeto deixa de existir.",
            "Podem ser contornadas as regras de validação.",
            "O programa passa automaticamente a utilizar herança."
        ],
        correta: 2,
        explicacao:
            "A alteração direta de atributos públicos pode originar estados inválidos. O encapsulamento ajuda a evitar este problema."
    }
];

export default questionarioAtributosMetodos;