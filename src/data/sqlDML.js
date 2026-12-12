// CodeLab Shop
// Base de dados inicial do laboratório DML

export const baseDadosDML = `
PRAGMA foreign_keys = ON;

CREATE TABLE Clientes (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE
);

CREATE TABLE Produtos (
    id INTEGER PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL CHECK (preco >= 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0)
);

CREATE TABLE Encomendas (
    id INTEGER PRIMARY KEY,
    cliente_id INTEGER NOT NULL,
    data DATE NOT NULL,

    FOREIGN KEY (cliente_id)
        REFERENCES Clientes(id)
);

CREATE TABLE DetalhesEncomenda (
    id INTEGER PRIMARY KEY,
    encomenda_id INTEGER NOT NULL,
    produto_id INTEGER NOT NULL,
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),

    FOREIGN KEY (encomenda_id)
        REFERENCES Encomendas(id),

    FOREIGN KEY (produto_id)
        REFERENCES Produtos(id),

    UNIQUE (encomenda_id, produto_id)
);

INSERT INTO Clientes (id, nome, email)
VALUES
    (1, 'Ana Silva', 'ana@example.com'),
    (2, 'Miguel Santos', 'miguel@example.com'),
    (3, 'Beatriz Costa', 'beatriz@example.com'),
    (4, 'Pedro Sousa', 'pedro@example.com'),
    (5, 'Mariana Lopes', 'mariana@example.com');

INSERT INTO Produtos (id, nome, preco, stock)
VALUES
    (1, 'Teclado', 29.90, 15),
    (2, 'Rato', 19.90, 25),
    (3, 'Monitor', 149.90, 8),
    (4, 'Portátil', 749.90, 5),
    (5, 'Disco SSD', 69.90, 12),
    (6, 'Webcam', 39.90, 10),
    (7, 'Auscultadores', 49.90, 0),
    (8, 'Pen USB', 14.90, 30);

INSERT INTO Encomendas (id, cliente_id, data)
VALUES
    (1, 1, '2026-12-01'),
    (2, 2, '2026-12-02'),
    (3, 1, '2026-12-03'),
    (4, 3, '2026-12-04'),
    (5, 4, '2026-12-05'),
    (6, 2, '2026-12-06');

INSERT INTO DetalhesEncomenda
    (id, encomenda_id, produto_id, quantidade)
VALUES
    (1, 1, 1, 2),
    (2, 1, 2, 1),
    (3, 2, 4, 1),
    (4, 2, 6, 1),
    (5, 3, 5, 2),
    (6, 4, 3, 1),
    (7, 4, 1, 1),
    (8, 5, 8, 3),
    (9, 6, 2, 2),
    (10, 6, 6, 1);
`;

// Exemplos de instruções SQL

export const exemplosDML = [
    {
        id: 1,
        categoria: "SELECT",
        titulo: "SELECT — Todos os produtos",
        descricao: "Consultar todos os campos e registos.",
        sql: `SELECT * FROM Produtos;`
    },
    {
        id: 2,
        categoria: "SELECT",
        titulo: "SELECT — Campos específicos",
        descricao: "Consultar apenas os campos nome e preco.",
        sql: `SELECT nome, preco
FROM Produtos;`
    },
    {
        id: 3,
        categoria: "WHERE",
        titulo: "WHERE — Produtos até 50 euros",
        descricao: "Filtrar produtos pelo preço.",
        sql: `SELECT *
FROM Produtos
WHERE preco <= 50;`
    },
    {
        id: 4,
        categoria: "WHERE",
        titulo: "WHERE — Operador AND",
        descricao: "Combinar duas condições.",
        sql: `SELECT nome, preco, stock
FROM Produtos
WHERE preco <= 50
AND stock > 0;`
    },
    {
        id: 5,
        categoria: "WHERE",
        titulo: "WHERE — Operador OR",
        descricao: "Verificar condições alternativas.",
        sql: `SELECT *
FROM Produtos
WHERE stock = 0
OR preco > 100;`
    },
    {
        id: 6,
        categoria: "WHERE",
        titulo: "LIKE — Pesquisa por nome",
        descricao: "Pesquisar nomes iniciados pela letra M.",
        sql: `SELECT *
FROM Produtos
WHERE nome LIKE 'M%';`
    },
    {
        id: 7,
        categoria: "ORDER BY",
        titulo: "ORDER BY — Preço crescente",
        descricao: "Ordenar os produtos pelo preço.",
        sql: `SELECT nome, preco
FROM Produtos
ORDER BY preco ASC;`
    },
    {
        id: 8,
        categoria: "ORDER BY",
        titulo: "ORDER BY — Preço decrescente",
        descricao: "Apresentar primeiro os produtos mais caros.",
        sql: `SELECT nome, preco
FROM Produtos
ORDER BY preco DESC;`
    },
    {
        id: 9,
        categoria: "INSERT",
        titulo: "INSERT — Novo produto",
        descricao: "Inserir um novo registo na tabela Produtos.",
        sql: `INSERT INTO Produtos (nome, preco, stock)
VALUES ('Impressora', 129.90, 6);`
    },
    {
        id: 10,
        categoria: "UPDATE",
        titulo: "UPDATE — Alterar preço",
        descricao: "Atualizar o preço de um produto.",
        sql: `UPDATE Produtos
SET preco = 24.90
WHERE id = 1;`
    },
    {
        id: 11,
        categoria: "UPDATE",
        titulo: "UPDATE — Atualizar stock",
        descricao: "Acrescentar cinco unidades ao stock.",
        sql: `UPDATE Produtos
SET stock = stock + 5
WHERE id = 2;`
    },
    {
        id: 12,
        categoria: "DELETE",
        titulo: "DELETE — Eliminar produto",
        descricao: "Eliminar um produto sem encomendas associadas.",
        sql: `DELETE FROM Produtos
WHERE id = 7;`
    },
    {
        id: 13,
        categoria: "Agregação",
        titulo: "COUNT — Número de produtos",
        descricao: "Contar os registos de uma tabela.",
        sql: `SELECT COUNT(*) AS total_produtos
FROM Produtos;`
    },
    {
        id: 14,
        categoria: "Agregação",
        titulo: "SUM — Total de unidades",
        descricao: "Calcular o total de unidades em stock.",
        sql: `SELECT SUM(stock) AS total_stock
FROM Produtos;`
    },
    {
        id: 15,
        categoria: "Agregação",
        titulo: "AVG — Preço médio",
        descricao: "Calcular a média dos preços.",
        sql: `SELECT ROUND(AVG(preco), 2) AS preco_medio
FROM Produtos;`
    },
    {
        id: 16,
        categoria: "Agregação",
        titulo: "MIN e MAX — Preços",
        descricao: "Identificar o menor e o maior preço.",
        sql: `SELECT
    MIN(preco) AS preco_minimo,
    MAX(preco) AS preco_maximo
FROM Produtos;`
    },
    {
        id: 17,
        categoria: "JOIN",
        titulo: "INNER JOIN — Clientes e encomendas",
        descricao: "Relacionar clientes com as suas encomendas.",
        sql: `SELECT
    Clientes.nome,
    Encomendas.id AS encomenda,
    Encomendas.data
FROM Clientes
INNER JOIN Encomendas
    ON Clientes.id = Encomendas.cliente_id
ORDER BY Encomendas.id;`
    },
    {
        id: 18,
        categoria: "JOIN",
        titulo: "LEFT JOIN — Todos os clientes",
        descricao: "Incluir clientes que ainda não fizeram encomendas.",
        sql: `SELECT
    Clientes.nome,
    Encomendas.id AS encomenda
FROM Clientes
LEFT JOIN Encomendas
    ON Clientes.id = Encomendas.cliente_id
ORDER BY Clientes.id;`
    },
    {
        id: 19,
        categoria: "GROUP BY",
        titulo: "GROUP BY — Encomendas por cliente",
        descricao: "Contar as encomendas de cada cliente.",
        sql: `SELECT
    Clientes.nome,
    COUNT(Encomendas.id) AS total
FROM Clientes
LEFT JOIN Encomendas
    ON Clientes.id = Encomendas.cliente_id
GROUP BY Clientes.id, Clientes.nome
ORDER BY total DESC;`
    },
    {
        id: 20,
        categoria: "HAVING",
        titulo: "HAVING — Clientes com várias encomendas",
        descricao: "Filtrar os resultados de um agrupamento.",
        sql: `SELECT
    Clientes.nome,
    COUNT(Encomendas.id) AS total
FROM Clientes
INNER JOIN Encomendas
    ON Clientes.id = Encomendas.cliente_id
GROUP BY Clientes.id, Clientes.nome
HAVING COUNT(Encomendas.id) > 1;`
    },
    {
        id: 21,
        categoria: "JOIN",
        titulo: "JOIN — Valor de cada encomenda",
        descricao: "Relacionar três tabelas e calcular valores.",
        sql: `SELECT
    Encomendas.id AS encomenda,
    Clientes.nome AS cliente,
    ROUND(SUM(
        Produtos.preco * DetalhesEncomenda.quantidade
    ), 2) AS total
FROM Encomendas
INNER JOIN Clientes
    ON Encomendas.cliente_id = Clientes.id
INNER JOIN DetalhesEncomenda
    ON Encomendas.id = DetalhesEncomenda.encomenda_id
INNER JOIN Produtos
    ON DetalhesEncomenda.produto_id = Produtos.id
GROUP BY Encomendas.id, Clientes.nome
ORDER BY Encomendas.id;`
    },
    {
        id: 22,
        categoria: "Integridade",
        titulo: "CHECK — Testar preço inválido",
        descricao: "Verificar a rejeição de um preço negativo.",
        sql: `INSERT INTO Produtos (nome, preco, stock)
VALUES ('Produto inválido', -10, 5);`
    },
    {
        id: 23,
        categoria: "Integridade",
        titulo: "FOREIGN KEY — Cliente inexistente",
        descricao: "Testar a integridade referencial.",
        sql: `INSERT INTO Encomendas (cliente_id, data)
VALUES (99999, '2026-12-11');`
    },
    {
        id: 24,
        categoria: "Integridade",
        titulo: "UNIQUE — Email duplicado",
        descricao: "Testar a restrição de unicidade.",
        sql: `INSERT INTO Clientes (nome, email)
VALUES ('Outro cliente', 'ana@example.com');`
    },
    {
        id: 25,
        categoria: "Integridade",
        titulo: "DELETE — Produto referenciado",
        descricao: "Testar a eliminação de um produto associado a encomendas.",
        sql: `DELETE FROM Produtos
WHERE id = 1;`
    }
];

export default exemplosDML;