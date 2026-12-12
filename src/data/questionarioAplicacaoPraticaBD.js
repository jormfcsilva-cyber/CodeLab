const questionarioAplicacaoPraticaBD = [
    {
        id: 1,
        pergunta: "Qual é a finalidade da tabela DetalhesEncomenda?",
        opcoes: [
            "Guardar os dados pessoais dos clientes",
            "Relacionar encomendas com produtos",
            "Substituir a tabela Produtos",
            "Guardar apenas o stock disponível"
        ],
        correta: 1,
        explicacao: "A tabela DetalhesEncomenda permite implementar o relacionamento N:M entre Encomendas e Produtos."
    },
    {
        id: 2,
        pergunta: "Que instrução SQL permite registar uma nova encomenda?",
        opcoes: [
            "ALTER TABLE",
            "SELECT",
            "INSERT INTO",
            "DROP TABLE"
        ],
        correta: 2,
        explicacao: "INSERT INTO permite inserir novos registos numa tabela."
    },
    {
        id: 3,
        pergunta: "Que instrução permite atualizar o stock de um produto?",
        opcoes: [
            "UPDATE",
            "CREATE",
            "SELECT",
            "DROP"
        ],
        correta: 0,
        explicacao: "UPDATE permite modificar os valores de registos existentes."
    },
    {
        id: 4,
        pergunta: "O que deve acontecer quando a quantidade encomendada excede o stock disponível?",
        opcoes: [
            "O stock deve ficar negativo",
            "A encomenda deve ser registada parcialmente",
            "O produto deve ser eliminado",
            "A operação deve ser rejeitada"
        ],
        correta: 3,
        explicacao: "A validação do stock impede encomendas que não podem ser satisfeitas."
    },
    {
        id: 5,
        pergunta: "Qual é a função de uma chave estrangeira?",
        opcoes: [
            "Ordenar automaticamente os registos",
            "Relacionar tabelas e garantir a integridade referencial",
            "Calcular o valor das vendas",
            "Eliminar registos duplicados em todas as tabelas"
        ],
        correta: 1,
        explicacao: "Uma chave estrangeira estabelece uma referência a uma chave de outra tabela ou da própria tabela."
    },
    {
        id: 6,
        pergunta: "Qual é a finalidade de uma transação numa base de dados?",
        opcoes: [
            "Criar automaticamente uma base de dados",
            "Substituir todas as instruções SELECT",
            "Executar um conjunto de operações como uma unidade lógica",
            "Aumentar o stock dos produtos"
        ],
        correta: 2,
        explicacao: "Uma transação permite tratar várias operações como uma unidade, garantindo a sua atomicidade."
    },
    {
        id: 7,
        pergunta: "Que instrução confirma as alterações efetuadas numa transação?",
        opcoes: [
            "COMMIT",
            "ROLLBACK",
            "DELETE",
            "SELECT"
        ],
        correta: 0,
        explicacao: "COMMIT confirma as alterações efetuadas durante a transação."
    },
    {
        id: 8,
        pergunta: "Se uma operação falhar depois de uma encomenda ter sido inserida, mas antes do COMMIT, que instrução permite anular as alterações?",
        opcoes: [
            "UPDATE",
            "CREATE TABLE",
            "INSERT INTO",
            "ROLLBACK"
        ],
        correta: 3,
        explicacao: "ROLLBACK anula as alterações ainda não confirmadas da transação."
    },
    {
        id: 9,
        pergunta: "Que função SQL permite calcular o total das vendas?",
        opcoes: [
            "COUNT()",
            "SUM()",
            "MIN()",
            "AVG()"
        ],
        correta: 1,
        explicacao: "SUM() permite somar os valores das vendas registadas."
    },
    {
        id: 10,
        pergunta: "O que acontece aos dados do CodeLab Shop quando a base de dados em memória é reiniciada?",
        opcoes: [
            "São enviados automaticamente para o MySQL",
            "São guardados permanentemente no GitHub",
            "São substituídos pelos dados iniciais",
            "São enviados para o Google Drive"
        ],
        correta: 2,
        explicacao: "O CodeLab Shop utiliza SQLite em memória. Ao reiniciar, a aplicação recria a base de dados com os dados iniciais."
    }
];

export default questionarioAplicacaoPraticaBD;