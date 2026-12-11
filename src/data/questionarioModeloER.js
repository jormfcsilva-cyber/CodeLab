
const questionarioModeloER = [
    {
        id: 1,
        pergunta: "Qual é o principal objetivo do Modelo Entidade-Relacionamento?",
        opcoes: [
            "Criar interfaces gráficas",
            "Representar conceptualmente os dados e os seus relacionamentos",
            "Executar instruções SQL",
            "Configurar um servidor Web"
        ],
        correta: 1,
        explicacao: "O Modelo ER permite representar os dados, as entidades, os atributos e os relacionamentos antes da implementação da base de dados."
    },
    {
        id: 2,
        pergunta: "O que representa uma entidade?",
        opcoes: [
            "Uma instrução SQL",
            "Uma ligação à Internet",
            "Um objeto ou conceito relevante do mundo real",
            "Um tipo de linguagem de programação"
        ],
        correta: 2,
        explicacao: "Uma entidade representa um objeto ou conceito sobre o qual pretendemos armazenar informação, como Cliente, Produto ou Encomenda."
    },
    {
        id: 3,
        pergunta: "Qual dos seguintes elementos pode ser um atributo da entidade Cliente?",
        opcoes: [
            "Email",
            "SELECT",
            "MySQL",
            "Relacionamento"
        ],
        correta: 0,
        explicacao: "O email é uma característica do cliente e, por isso, pode ser representado como um atributo."
    },
    {
        id: 4,
        pergunta: "Qual é a função de um atributo identificador?",
        opcoes: [
            "Eliminar uma entidade",
            "Ordenar automaticamente os dados",
            "Estabelecer uma ligação à Internet",
            "Identificar univocamente cada ocorrência de uma entidade"
        ],
        correta: 3,
        explicacao: "Um identificador permite distinguir cada ocorrência de uma entidade das restantes."
    },
    {
        id: 5,
        pergunta: "Um cliente pode efetuar várias encomendas e cada encomenda pertence a um único cliente. Qual é a cardinalidade?",
        opcoes: [
            "1:1",
            "1:N",
            "N:M",
            "0:0"
        ],
        correta: 1,
        explicacao: "Trata-se de um relacionamento de um para muitos, pois um cliente pode estar associado a várias encomendas."
    },
    {
        id: 6,
        pergunta: "Uma encomenda pode conter vários produtos e um produto pode integrar várias encomendas. Qual é a cardinalidade?",
        opcoes: [
            "1:1",
            "1:N",
            "N:M",
            "1:0"
        ],
        correta: 2,
        explicacao: "O relacionamento é de muitos para muitos, porque várias ocorrências de cada entidade podem estar relacionadas."
    },
    {
        id: 7,
        pergunta: "O que significa uma cardinalidade mínima igual a zero?",
        opcoes: [
            "A participação no relacionamento é facultativa",
            "A entidade não possui atributos",
            "O relacionamento é sempre obrigatório",
            "A entidade deve ser eliminada"
        ],
        correta: 0,
        explicacao: "Uma cardinalidade mínima de zero indica que uma ocorrência pode existir sem participar nesse relacionamento."
    },
    {
        id: 8,
        pergunta: "Na notação de Chen, que figura representa um relacionamento?",
        opcoes: [
            "Círculo",
            "Triângulo",
            "Retângulo",
            "Losango"
        ],
        correta: 3,
        explicacao: "Na notação de Chen, as entidades são representadas por retângulos, os atributos por elipses e os relacionamentos por losangos."
    },
    {
        id: 9,
        pergunta: "Como se representa normalmente um relacionamento N:M no modelo relacional?",
        opcoes: [
            "Eliminando uma das entidades",
            "Criando uma tabela associativa",
            "Criando apenas um atributo de texto",
            "Duplicando todos os registos"
        ],
        correta: 1,
        explicacao: "Uma tabela associativa permite estabelecer a ligação entre as duas tabelas através das respetivas chaves estrangeiras."
    },
    {
        id: 10,
        pergunta: "Em que fase do desenvolvimento de uma PAP deve ser elaborado o Modelo ER?",
        opcoes: [
            "Apenas depois da apresentação final",
            "Depois de eliminar a base de dados",
            "Durante a análise e conceção do sistema",
            "Exclusivamente durante os testes finais"
        ],
        correta: 2,
        explicacao: "O Modelo ER deve ser elaborado durante a análise e conceção, orientando a estruturação e implementação da base de dados."
    }
];

export default questionarioModeloER;
