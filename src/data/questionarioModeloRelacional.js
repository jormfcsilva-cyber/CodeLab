
const questionarioModeloRelacional = [
    {
        id: 1,
        pergunta: "Como são representados os dados no modelo relacional?",
        opcoes: [
            "Através de fluxogramas",
            "Através de tabelas",
            "Através de classes",
            "Através de ficheiros de texto"
        ],
        correta: 1,
        explicacao:
            "No modelo relacional, os dados são organizados em relações, normalmente representadas por tabelas."
    },
    {
        id: 2,
        pergunta: "Qual é a principal função de uma chave primária?",
        opcoes: [
            "Ordenar alfabeticamente os registos",
            "Permitir valores duplicados",
            "Identificar univocamente cada registo",
            "Eliminar automaticamente registos"
        ],
        correta: 2,
        explicacao:
            "Uma chave primária identifica cada registo de forma única e não admite valores nulos."
    },
    {
        id: 3,
        pergunta: "Qual é a função de uma chave estrangeira?",
        opcoes: [
            "Estabelecer uma referência a uma chave de outra tabela ou da própria tabela",
            "Substituir todos os atributos",
            "Impedir qualquer repetição de valores",
            "Calcular o número de registos"
        ],
        correta: 0,
        explicacao:
            "Uma chave estrangeira permite estabelecer relacionamentos e garantir a integridade referencial."
    },
    {
        id: 4,
        pergunta: "Como se implementa normalmente um relacionamento 1:N?",
        opcoes: [
            "Eliminando uma das tabelas",
            "Duplicando todos os registos",
            "Criando uma chave estrangeira no lado 1",
            "Criando uma chave estrangeira no lado N"
        ],
        correta: 3,
        explicacao:
            "A chave estrangeira é colocada na tabela correspondente ao lado N do relacionamento."
    },
    {
        id: 5,
        pergunta: "Como se transforma um relacionamento N:M no modelo relacional?",
        opcoes: [
            "Utilizando apenas uma tabela",
            "Criando uma tabela associativa",
            "Eliminando as chaves primárias",
            "Criando uma coluna com vários valores"
        ],
        correta: 1,
        explicacao:
            "Uma tabela associativa permite transformar um relacionamento N:M em dois relacionamentos 1:N."
    },
    {
        id: 6,
        pergunta: "O que caracteriza uma chave primária composta?",
        opcoes: [
            "É constituída apenas por texto",
            "Pode conter valores nulos",
            "É constituída por dois ou mais atributos",
            "Existe apenas em bases de dados pequenas"
        ],
        correta: 2,
        explicacao:
            "Uma chave primária composta utiliza uma combinação de atributos para identificar univocamente cada registo."
    },
    {
        id: 7,
        pergunta: "O que acontece ao inserir uma encomenda com um id_cliente inexistente, quando existe uma restrição FOREIGN KEY?",
        opcoes: [
            "A operação é rejeitada",
            "O cliente é criado automaticamente",
            "Todas as encomendas são eliminadas",
            "A chave primária é alterada"
        ],
        correta: 0,
        explicacao:
            "A operação viola a integridade referencial e deve ser rejeitada pelo SGBD."
    },
    {
        id: 8,
        pergunta: "Qual é um dos principais objetivos da normalização?",
        opcoes: [
            "Aumentar a duplicação dos dados",
            "Eliminar todos os relacionamentos",
            "Criar apenas uma tabela",
            "Reduzir redundâncias e evitar anomalias"
        ],
        correta: 3,
        explicacao:
            "A normalização permite organizar os dados, reduzir redundâncias e evitar anomalias de inserção, atualização e eliminação."
    },
    {
        id: 9,
        pergunta: "No CodeLab Shop, qual é a chave primária da tabela LinhasEncomenda?",
        opcoes: [
            "Apenas id_produto",
            "A combinação de id_encomenda e id_produto",
            "A quantidade",
            "O preco_unitario"
        ],
        correta: 1,
        explicacao:
            "A combinação de id_encomenda e id_produto identifica cada linha da encomenda neste modelo."
    },
    {
        id: 10,
        pergunta: "Porque se guarda o preco_unitario na tabela LinhasEncomenda?",
        opcoes: [
            "Para substituir a chave estrangeira",
            "Para eliminar a tabela Produtos",
            "Para preservar o preço praticado no momento da compra",
            "Para impedir alterações ao stock"
        ],
        correta: 2,
        explicacao:
            "O preço registado na encomenda deve permanecer independente de futuras alterações ao preço atual do produto."
    }
];

export default questionarioModeloRelacional;
