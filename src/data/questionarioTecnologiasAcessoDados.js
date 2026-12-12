const questionarioTecnologiasAcessoDados = [
    {
        id: 1,
        pergunta: "Qual é a principal função de um conector de bases de dados?",
        opcoes: [
            "Criar interfaces gráficas",
            "Permitir a comunicação entre uma aplicação e um SGBD",
            "Substituir o sistema operativo",
            "Compilar programas"
        ],
        correta: 1,
        explicacao: "Um conector permite estabelecer ligações, executar instruções SQL e obter resultados de um SGBD."
    },
    {
        id: 2,
        pergunta: "Qual dos seguintes conectores permite aceder ao MySQL através de Python?",
        opcoes: [
            "JDBC",
            "React Router",
            "mysql-connector-python",
            "MySqlConnector"
        ],
        correta: 2,
        explicacao: "mysql-connector-python é um conector oficial do MySQL para Python."
    },
    {
        id: 3,
        pergunta: "Qual é a tecnologia de acesso a bases de dados utilizada em Java?",
        opcoes: [
            "JDBC",
            "PDO",
            "mysql2",
            "Bootstrap"
        ],
        correta: 0,
        explicacao: "JDBC é a API Java que permite comunicar com bases de dados através de drivers específicos."
    },
    {
        id: 4,
        pergunta: "Qual é a porta utilizada por defeito pelo MySQL?",
        opcoes: [
            "80",
            "443",
            "5173",
            "3306"
        ],
        correta: 3,
        explicacao: "O MySQL utiliza normalmente a porta 3306, embora esta possa ser alterada na configuração do servidor."
    },
    {
        id: 5,
        pergunta: "Qual das seguintes tecnologias é utilizada em PHP para aceder a bases de dados?",
        opcoes: [
            "JDBC",
            "PDO",
            "Vite",
            "Tkinter"
        ],
        correta: 1,
        explicacao: "PDO disponibiliza uma interface de acesso a diferentes SGBD através de drivers específicos."
    },
    {
        id: 6,
        pergunta: "Qual é uma das vantagens das consultas parametrizadas?",
        opcoes: [
            "Eliminam a necessidade de um SGBD",
            "Impedem todos os erros de programação",
            "Ajudam a prevenir ataques de SQL Injection",
            "Substituem as chaves primárias"
        ],
        correta: 2,
        explicacao: "As consultas parametrizadas separam a instrução SQL dos valores fornecidos pelo utilizador."
    },
    {
        id: 7,
        pergunta: "O que pode indicar o erro MySQL 1045?",
        opcoes: [
            "Acesso negado devido a problemas de autenticação ou permissões",
            "Consulta executada com sucesso",
            "Tabela vazia",
            "Ligação encerrada corretamente"
        ],
        correta: 0,
        explicacao: "O erro 1045 indica normalmente um problema de autenticação ou de autorização de acesso."
    },
    {
        id: 8,
        pergunta: "Onde devem ser guardadas as credenciais de uma base de dados numa aplicação Web?",
        opcoes: [
            "No código React enviado ao navegador",
            "Num ficheiro JavaScript público",
            "No HTML da página",
            "No servidor, utilizando uma configuração segura"
        ],
        correta: 3,
        explicacao: "As credenciais devem permanecer no servidor e não devem ser expostas ao navegador ou a repositórios públicos."
    },
    {
        id: 9,
        pergunta: "Qual é a finalidade de fechar uma ligação quando deixa de ser necessária?",
        opcoes: [
            "Eliminar os registos da base de dados",
            "Libertar recursos utilizados pela aplicação e pelo servidor",
            "Desinstalar o conector",
            "Alterar a estrutura das tabelas"
        ],
        correta: 1,
        explicacao: "O encerramento da ligação permite libertar recursos. Em aplicações com pools de ligações, estas podem ser devolvidas ao pool."
    },
    {
        id: 10,
        pergunta: "Que tecnologia seria adequada para uma PAP desenvolvida em C# com MySQL?",
        opcoes: [
            "JDBC",
            "mysql-connector-python",
            "MySqlConnector",
            "PDO"
        ],
        correta: 2,
        explicacao: "MySqlConnector permite que aplicações .NET, incluindo C#, comuniquem com MySQL e MariaDB."
    }
];

export default questionarioTecnologiasAcessoDados;