const exemplosDDL = [
    {
        id: 1,
        titulo: "CREATE TABLE — Clientes",
        descricao: "Criar uma tabela com chave primária e restrições.",
        sql: `CREATE TABLE Clientes (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE
);`
    },
    {
        id: 2,
        titulo: "CREATE TABLE — Produtos",
        descricao: "Criar uma tabela com restrições CHECK.",
        sql: `CREATE TABLE Produtos (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL CHECK (preco >= 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);`
    },
    {
        id: 3,
        titulo: "CREATE TABLE — Encomendas",
        descricao: "Criar uma tabela com chave estrangeira.",
        sql: `CREATE TABLE Encomendas (
    id INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    data DATE NOT NULL DEFAULT CURRENT_DATE,
    FOREIGN KEY (cliente_id)
        REFERENCES Clientes(id)
);`
    },
    {
        id: 4,
        titulo: "CREATE TABLE — DetalhesEncomenda",
        descricao: "Implementar uma tabela associativa.",
        sql: `CREATE TABLE DetalhesEncomenda (
    id INTEGER PRIMARY KEY,
    encomenda_id INTEGER NOT NULL,
    produto_id INTEGER NOT NULL,
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    FOREIGN KEY (encomenda_id)
        REFERENCES Encomendas(id),
    FOREIGN KEY (produto_id)
        REFERENCES Produtos(id),
    UNIQUE (encomenda_id, produto_id)
);`
    },
    {
        id: 5,
        titulo: "ALTER TABLE — Adicionar campo",
        descricao: "Adicionar o campo telefone à tabela Clientes.",
        sql: `ALTER TABLE Clientes
ADD COLUMN telefone VARCHAR(20);`
    },
    {
        id: 6,
        titulo: "ALTER TABLE — Renomear tabela",
        descricao: "Alterar o nome da tabela Produtos.",
        sql: `ALTER TABLE Produtos
RENAME TO Artigos;`
    },
    {
        id: 7,
        titulo: "CREATE INDEX",
        descricao: "Criar um índice para facilitar pesquisas.",
        sql: `CREATE INDEX idx_clientes_nome
ON Clientes(nome);`
    },
    {
        id: 8,
        titulo: "DROP TABLE",
        descricao: "Eliminar a tabela DetalhesEncomenda.",
        sql: `DROP TABLE DetalhesEncomenda;`
    },
    {
        id: 9,
        titulo: "Testar erro de sintaxe",
        descricao: "Identificar uma instrução SQL incorreta.",
        sql: `CREAT TABLE Teste (
    id INTEGER PRIMARY KEY
);`
    },
    {
        id: 10,
        titulo: "Testar integridade referencial",
        descricao: "Tentar inserir uma encomenda de um cliente inexistente.",
        sql: `INSERT INTO Encomendas (id, cliente_id)
VALUES (1, 999);`
    }
];

export default exemplosDDL;