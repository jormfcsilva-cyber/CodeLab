
const questionarioConceitosFundamentais = [
    {
        id: 1,
        pergunta: "O que são dados?",
        opcoes: [
            "Programas de gestão",
            "Factos ou valores ainda não interpretados",
            "Resultados de uma análise",
            "Sistemas operativos"
        ],
        correta: 1,
        explicacao: "Os dados são factos, valores ou registos que podem ser processados para produzir informação."
    },
    {
        id: 2,
        pergunta: "Quando é que os dados se transformam em informação?",
        opcoes: [
            "Quando são eliminados",
            "Quando são duplicados",
            "Quando são organizados e interpretados num contexto",
            "Quando são guardados num ficheiro"
        ],
        correta: 2,
        explicacao: "A informação resulta do tratamento e da interpretação dos dados num determinado contexto."
    },
    {
        id: 3,
        pergunta: "O que é uma base de dados?",
        opcoes: [
            "Um conjunto organizado de dados relacionados",
            "Uma linguagem de programação",
            "Um sistema operativo",
            "Um documento de texto"
        ],
        correta: 0,
        explicacao: "Uma base de dados permite armazenar e organizar dados para facilitar a sua consulta e gestão."
    },
    {
        id: 4,
        pergunta: "O que significa a sigla SGBD?",
        opcoes: [
            "Sistema Global de Bases Digitais",
            "Serviço Geral de Backup de Dados",
            "Sistema Gráfico de Bases de Dados",
            "Sistema de Gestão de Bases de Dados"
        ],
        correta: 3,
        explicacao: "Um SGBD é um sistema de software que permite criar, consultar, modificar e administrar bases de dados."
    },
    {
        id: 5,
        pergunta: "Qual dos seguintes é um exemplo de SGBD?",
        opcoes: [
            "Visual Studio Code",
            "MySQL",
            "React",
            "HTML"
        ],
        correta: 1,
        explicacao: "O MySQL é um Sistema de Gestão de Bases de Dados relacionais."
    },
    {
        id: 6,
        pergunta: "Qual é uma vantagem da utilização de um SGBD?",
        opcoes: [
            "Aumentar a duplicação dos dados",
            "Eliminar a necessidade de segurança",
            "Facilitar a integridade e a gestão dos dados",
            "Impedir a realização de consultas"
        ],
        correta: 2,
        explicacao: "Um SGBD disponibiliza mecanismos que ajudam a garantir a integridade, a segurança e a consistência dos dados."
    },
    {
        id: 7,
        pergunta: "Numa base de dados relacional, como são normalmente organizados os dados?",
        opcoes: [
            "Em tabelas constituídas por linhas e colunas",
            "Exclusivamente em imagens",
            "Em ficheiros executáveis",
            "Em páginas HTML"
        ],
        correta: 0,
        explicacao: "No modelo relacional, os dados são representados através de tabelas com linhas e colunas."
    },
    {
        id: 8,
        pergunta: "Qual é a finalidade de uma consulta a uma base de dados?",
        opcoes: [
            "Desinstalar o SGBD",
            "Duplicar todos os registos",
            "Desligar o computador",
            "Obter dados ou informação segundo determinados critérios"
        ],
        correta: 3,
        explicacao: "As consultas permitem selecionar, filtrar, relacionar e processar dados."
    },
    {
        id: 9,
        pergunta: "Qual é a principal finalidade de uma cópia de segurança?",
        opcoes: [
            "Aumentar o número de utilizadores",
            "Permitir recuperar dados em caso de perda",
            "Eliminar os dados originais",
            "Substituir as palavras-passe"
        ],
        correta: 1,
        explicacao: "Uma cópia de segurança permite recuperar dados em caso de falha, perda ou eliminação acidental."
    },
    {
        id: 10,
        pergunta: "Numa PAP sobre uma loja online, para que pode servir uma base de dados?",
        opcoes: [
            "Apenas para definir as cores da aplicação",
            "Exclusivamente para apresentar imagens",
            "Para gerir produtos, clientes, encomendas e stocks",
            "Para substituir toda a programação da aplicação"
        ],
        correta: 2,
        explicacao: "Uma base de dados permite armazenar e relacionar os dados essenciais ao funcionamento da loja online."
    }
];

export default questionarioConceitosFundamentais;
