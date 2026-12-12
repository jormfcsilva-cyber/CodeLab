
const questionarioCRUD = [
    {
        id: 1,
        pergunta: "Qual é o significado da sigla CRUD?",
        opcoes: [
            "Connect, Read, Upload, Download",
            "Create, Read, Update, Delete",
            "Create, Run, Use, Drop",
            "Copy, Read, Update, Design"
        ],
        correta: 1,
        explicacao:
            "CRUD representa as quatro operações fundamentais de gestão de dados: criar, consultar, atualizar e eliminar registos."
    },
    {
        id: 2,
        pergunta: "Qual é a instrução SQL correspondente à operação Create?",
        opcoes: [
            "SELECT",
            "CREATE TABLE",
            "INSERT",
            "UPDATE"
        ],
        correta: 2,
        explicacao:
            "No contexto CRUD, Create corresponde à inserção de novos registos através da instrução INSERT. CREATE TABLE pertence à linguagem DDL."
    },
    {
        id: 3,
        pergunta: "Qual é a operação CRUD que permite consultar registos?",
        opcoes: [
            "Read",
            "Create",
            "Update",
            "Delete"
        ],
        correta: 0,
        explicacao:
            "Read permite consultar os dados armazenados, utilizando normalmente a instrução SELECT."
    },
    {
        id: 4,
        pergunta: "Qual é a finalidade da cláusula WHERE numa instrução UPDATE?",
        opcoes: [
            "Criar uma nova tabela",
            "Ordenar os registos",
            "Eliminar a base de dados",
            "Identificar os registos que devem ser atualizados"
        ],
        correta: 3,
        explicacao:
            "A cláusula WHERE permite selecionar os registos que serão atualizados. Sem esta cláusula, todos os registos da tabela poderão ser alterados."
    },
    {
        id: 5,
        pergunta: "Qual é uma das principais vantagens das instruções SQL parametrizadas?",
        opcoes: [
            "Dispensam a utilização de um SGBD",
            "Ajudam a prevenir ataques de SQL Injection",
            "Eliminam a necessidade de tabelas",
            "Transformam automaticamente SQL em HTML"
        ],
        correta: 1,
        explicacao:
            "A parametrização separa a instrução SQL dos valores introduzidos pelo utilizador, evitando que esses valores sejam interpretados como parte do comando SQL."
    },
    {
        id: 6,
        pergunta: "Porque devemos validar os dados antes de inserir um produto?",
        opcoes: [
            "Para alterar o aspeto da interface",
            "Para aumentar o número de tabelas",
            "Para evitar o armazenamento de dados inválidos",
            "Para substituir as chaves primárias"
        ],
        correta: 2,
        explicacao:
            "A validação permite rejeitar dados incorretos, como nomes vazios, preços negativos ou quantidades inválidas."
    },
    {
        id: 7,
        pergunta: "Qual é a instrução SQL utilizada para eliminar um registo?",
        opcoes: [
            "DELETE",
            "DROP TABLE",
            "REMOVE DATABASE",
            "ALTER TABLE"
        ],
        correta: 0,
        explicacao:
            "DELETE elimina registos de uma tabela. DROP TABLE elimina a própria tabela e a sua estrutura."
    },
    {
        id: 8,
        pergunta: "Qual é a principal responsabilidade da camada de serviços numa aplicação CRUD?",
        opcoes: [
            "Definir exclusivamente as cores da interface",
            "Apresentar imagens ao utilizador",
            "Substituir o sistema operativo",
            "Gerir a lógica e as operações de acesso aos dados"
        ],
        correta: 3,
        explicacao:
            "A camada de serviços centraliza a lógica da aplicação e as operações de acesso aos dados, permitindo separar responsabilidades."
    },
    {
        id: 9,
        pergunta: "Qual é a tecnologia Java utilizada para executar instruções SQL parametrizadas?",
        opcoes: [
            "JavaFX",
            "JDBC com PreparedStatement",
            "Swing",
            "HTML5"
        ],
        correta: 1,
        explicacao:
            "JDBC permite estabelecer ligações a bases de dados. PreparedStatement permite executar instruções SQL parametrizadas."
    },
    {
        id: 10,
        pergunta: "Numa PAP de gestão de uma biblioteca, qual é um exemplo de aplicação das quatro operações CRUD?",
        opcoes: [
            "Alterar apenas a cor dos menus",
            "Criar exclusivamente uma página inicial",
            "Registar, consultar, atualizar e eliminar livros",
            "Instalar um editor de código"
        ],
        correta: 2,
        explicacao:
            "Uma aplicação de gestão de biblioteca pode utilizar CRUD para gerir livros, leitores, empréstimos e outros dados."
    }
];

export default questionarioCRUD;
