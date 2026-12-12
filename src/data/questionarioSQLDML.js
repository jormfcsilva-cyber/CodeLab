const questionarioSQLDML = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade da linguagem DML?",
        opcoes: [
            "Criar a estrutura de uma base de dados",
            "Consultar e manipular os dados",
            "Gerir as permissões dos utilizadores",
            "Instalar um SGBD"
        ],
        correta: 1,
        explicacao: "A DML permite consultar, inserir, atualizar e eliminar dados de uma base de dados."
    },
    {
        id: 2,
        pergunta: "Qual das seguintes instruções consulta todos os campos da tabela Produtos?",
        opcoes: [
            "SHOW Produtos;",
            "GET * FROM Produtos;",
            "SELECT * FROM Produtos;",
            "SELECT Produtos;"
        ],
        correta: 2,
        explicacao: "SELECT * FROM Produtos devolve todas as colunas da tabela Produtos."
    },
    {
        id: 3,
        pergunta: "Qual é a finalidade da cláusula WHERE?",
        opcoes: [
            "Filtrar os registos segundo uma condição",
            "Ordenar os resultados",
            "Criar uma tabela",
            "Agrupar os resultados"
        ],
        correta: 0,
        explicacao: "WHERE permite selecionar os registos que satisfazem uma determinada condição."
    },
    {
        id: 4,
        pergunta: "Que instrução permite adicionar um novo registo a uma tabela?",
        opcoes: [
            "ALTER TABLE",
            "UPDATE",
            "CREATE TABLE",
            "INSERT INTO"
        ],
        correta: 3,
        explicacao: "INSERT INTO permite inserir novos registos numa tabela existente."
    },
    {
        id: 5,
        pergunta: "O que acontece ao executar UPDATE Produtos SET stock = 0 sem uma cláusula WHERE?",
        opcoes: [
            "A tabela Produtos é eliminada",
            "O stock de todos os produtos passa a zero",
            "Apenas o primeiro produto é atualizado",
            "A instrução é sempre rejeitada"
        ],
        correta: 1,
        explicacao: "Sem WHERE, a instrução UPDATE afeta todos os registos da tabela."
    },
    {
        id: 6,
        pergunta: "Qual é a função SQL utilizada para contar registos?",
        opcoes: [
            "SUM()",
            "AVG()",
            "COUNT()",
            "MAX()"
        ],
        correta: 2,
        explicacao: "COUNT(*) devolve o número de registos selecionados pela consulta."
    },
    {
        id: 7,
        pergunta: "Qual é a finalidade de INNER JOIN?",
        opcoes: [
            "Combinar registos que satisfazem a condição de junção",
            "Eliminar registos duplicados",
            "Criar uma chave primária",
            "Ordenar os registos por ordem crescente"
        ],
        correta: 0,
        explicacao: "INNER JOIN combina os registos das tabelas que satisfazem a condição definida em ON."
    },
    {
        id: 8,
        pergunta: "Qual é a cláusula utilizada para filtrar grupos após uma agregação?",
        opcoes: [
            "ORDER BY",
            "DISTINCT",
            "WHERE",
            "HAVING"
        ],
        correta: 3,
        explicacao: "HAVING permite aplicar condições aos grupos, frequentemente utilizando funções de agregação."
    },
    {
        id: 9,
        pergunta: "O que acontece quando se tenta inserir uma encomenda com um cliente inexistente, estando a integridade referencial ativa?",
        opcoes: [
            "O cliente é criado automaticamente",
            "A operação é rejeitada",
            "A tabela Clientes é eliminada",
            "A encomenda é sempre inserida"
        ],
        correta: 1,
        explicacao: "A restrição FOREIGN KEY impede referências inválidas a registos de outras tabelas."
    },
    {
        id: 10,
        pergunta: "Numa aplicação PAP de gestão de uma loja, que instrução permite diminuir o stock de um produto após uma venda?",
        opcoes: [
            "CREATE TABLE",
            "SELECT",
            "UPDATE",
            "DROP TABLE"
        ],
        correta: 2,
        explicacao: "UPDATE permite alterar o stock do produto vendido, utilizando WHERE para identificar o registo correto."
    }
];

export default questionarioSQLDML;