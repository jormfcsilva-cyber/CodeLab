const questionarioSQLDDL = [
    {
        id: 1,
        pergunta: "Qual é a principal finalidade da linguagem DDL?",
        opcoes: [
            "Consultar registos",
            "Definir e alterar estruturas de bases de dados",
            "Criar interfaces gráficas",
            "Atualizar valores de registos"
        ],
        correta: 1,
        explicacao: "A DDL permite criar, alterar e eliminar estruturas de bases de dados."
    },
    {
        id: 2,
        pergunta: "Qual é a instrução utilizada para criar uma tabela?",
        opcoes: [
            "INSERT TABLE",
            "NEW TABLE",
            "CREATE TABLE",
            "SELECT TABLE"
        ],
        correta: 2,
        explicacao: "CREATE TABLE permite definir uma nova tabela, os seus campos e restrições."
    },
    {
        id: 3,
        pergunta: "Qual é a função de uma PRIMARY KEY?",
        opcoes: [
            "Identificar univocamente cada registo",
            "Permitir valores repetidos na chave",
            "Eliminar automaticamente registos",
            "Ordenar alfabeticamente os campos"
        ],
        correta: 0,
        explicacao: "Uma chave primária identifica univocamente cada registo de uma tabela."
    },
    {
        id: 4,
        pergunta: "Qual é a restrição que impede valores NULL num campo?",
        opcoes: [
            "DEFAULT",
            "CHECK",
            "UNIQUE",
            "NOT NULL"
        ],
        correta: 3,
        explicacao: "NOT NULL impede que um campo contenha um valor NULL."
    },
    {
        id: 5,
        pergunta: "Qual é a instrução utilizada para acrescentar uma coluna a uma tabela?",
        opcoes: [
            "UPDATE TABLE",
            "ALTER TABLE ... ADD COLUMN",
            "INSERT COLUMN",
            "CREATE COLUMN"
        ],
        correta: 1,
        explicacao: "ALTER TABLE permite modificar a estrutura de uma tabela existente."
    },
    {
        id: 6,
        pergunta: "Qual é a função de uma FOREIGN KEY?",
        opcoes: [
            "Definir o valor por defeito",
            "Criar uma cópia da tabela",
            "Estabelecer uma referência a uma chave de outra tabela ou da própria tabela",
            "Impedir qualquer alteração à tabela"
        ],
        correta: 2,
        explicacao: "Uma chave estrangeira estabelece referências entre registos e permite garantir a integridade referencial."
    },
    {
        id: 7,
        pergunta: "O que faz a instrução DROP TABLE Produtos?",
        opcoes: [
            "Elimina a tabela Produtos e os seus dados",
            "Elimina apenas os registos duplicados",
            "Altera o nome da tabela",
            "Apresenta a estrutura da tabela"
        ],
        correta: 0,
        explicacao: "DROP TABLE elimina a estrutura da tabela e os dados nela armazenados, quando a operação é permitida."
    },
    {
        id: 8,
        pergunta: "Qual é a finalidade da restrição CHECK (preco >= 0)?",
        opcoes: [
            "Atribuir sempre o valor zero",
            "Ordenar os produtos pelo preço",
            "Eliminar o campo preco",
            "Impedir preços negativos"
        ],
        correta: 3,
        explicacao: "CHECK permite estabelecer condições de validade para os dados."
    },
    {
        id: 9,
        pergunta: "Qual é a função da restrição UNIQUE aplicada ao campo email?",
        opcoes: [
            "Tornar obrigatório o preenchimento do campo",
            "Impedir a repetição de valores de email não nulos",
            "Converter o email em chave estrangeira",
            "Eliminar automaticamente os emails"
        ],
        correta: 1,
        explicacao: "UNIQUE impede valores não nulos duplicados. Para impedir também valores NULL, utiliza-se NOT NULL."
    },
    {
        id: 10,
        pergunta: "Na implementação da base de dados de uma PAP, quando devemos utilizar DDL?",
        opcoes: [
            "Apenas durante a apresentação final",
            "Exclusivamente para consultar dados",
            "Na criação e evolução da estrutura da base de dados",
            "Apenas para desenvolver a interface gráfica"
        ],
        correta: 2,
        explicacao: "A DDL permite transformar o modelo relacional numa estrutura de base de dados e adaptá-la durante o desenvolvimento."
    }
];

export default questionarioSQLDDL;