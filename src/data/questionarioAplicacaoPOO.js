const questionarioAplicacaoPOO = [
    {
        id: 1,
        pergunta: "Qual é a superclasse do CodeLab Shop?",
        opcoes: [
            "Livro",
            "Produto",
            "Roupa",
            "Eletronica"
        ],
        correta: 1,
        explicacao:
            "Produto reúne os atributos e métodos comuns às diferentes categorias."
    },
    {
        id: 2,
        pergunta: "Que pilar da POO permite representar apenas as características essenciais de um produto?",
        opcoes: [
            "Herança",
            "Polimorfismo",
            "Abstração",
            "Encapsulamento"
        ],
        correta: 2,
        explicacao:
            "A abstração permite representar as características relevantes de uma entidade."
    },
    {
        id: 3,
        pergunta: "Porque foi declarado o atributo #stock como privado?",
        opcoes: [
            "Para impedir alterações diretas não validadas.",
            "Para impedir a criação de produtos.",
            "Para eliminar o stock.",
            "Para tornar o atributo global."
        ],
        correta: 0,
        explicacao:
            "O encapsulamento protege o estado interno do objeto e permite controlar as alterações através de métodos."
    },
    {
        id: 4,
        pergunta: "Qual é o preço final de um produto da categoria Roupa que custa 100 euros?",
        opcoes: [
            "100 euros",
            "95 euros",
            "90 euros",
            "85 euros"
        ],
        correta: 3,
        explicacao:
            "A classe Roupa redefine calcularDesconto() para aplicar um desconto de 15%."
    },
    {
        id: 5,
        pergunta: "Que conceito permite às subclasses reutilizar o método vender() da classe Produto?",
        opcoes: [
            "Renderização condicional",
            "Herança",
            "Recursividade",
            "Polimorfismo"
        ],
        correta: 1,
        explicacao:
            "A herança permite reutilizar os métodos públicos definidos na superclasse."
    },
    {
        id: 6,
        pergunta: "O que acontece quando se tenta vender uma quantidade superior ao stock disponível?",
        opcoes: [
            "O stock fica negativo.",
            "O produto é eliminado.",
            "A operação é rejeitada e o stock mantém-se.",
            "O stock é reposto automaticamente."
        ],
        correta: 2,
        explicacao:
            "O método vender() valida a quantidade e impede vendas superiores ao stock disponível."
    },
    {
        id: 7,
        pergunta: "Que método demonstra diretamente o polimorfismo através dos diferentes descontos?",
        opcoes: [
            "calcularDesconto()",
            "consultarId()",
            "consultarNome()",
            "consultarStock()"
        ],
        correta: 0,
        explicacao:
            "Cada subclasse redefine calcularDesconto() de acordo com a sua categoria."
    },
    {
        id: 8,
        pergunta: "Porque é criada uma nova instância do produto antes de atualizar o estado React?",
        opcoes: [
            "Para eliminar o produto original do histórico.",
            "Para aumentar automaticamente o preço.",
            "Para substituir a herança.",
            "Para preservar a imutabilidade do estado React e os métodos da classe."
        ],
        correta: 3,
        explicacao:
            "A criação de uma nova instância evita a alteração direta do estado e preserva as características da classe."
    },
    {
        id: 9,
        pergunta: "Qual é o método de arrays utilizado para calcular o total de unidades em stock?",
        opcoes: [
            "filter()",
            "reduce()",
            "find()",
            "push()"
        ],
        correta: 1,
        explicacao:
            "reduce() permite acumular os valores de stock de todos os produtos."
    },
    {
        id: 10,
        pergunta: "Qual seria uma evolução natural do CodeLab Shop para um projeto PAP?",
        opcoes: [
            "Eliminar todas as validações.",
            "Substituir as classes por variáveis globais.",
            "Integrar uma base de dados e uma API REST.",
            "Impedir a criação de novos produtos."
        ],
        correta: 2,
        explicacao:
            "Uma base de dados permitiria armazenar os produtos e vendas de forma persistente, enquanto uma API REST permitiria comunicar com o servidor."
    }
];

export default questionarioAplicacaoPOO;