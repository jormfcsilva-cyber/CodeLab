import { criarBaseDados } from "./motorSQL";


// Inicializar a base de dados da loja

export async function criarLoja() {

    const db = await criarBaseDados();

    try {

        db.run(`
            CREATE TABLE Clientes (
                id INTEGER PRIMARY KEY,
                nome TEXT NOT NULL,
                email TEXT UNIQUE,
                telefone TEXT
            );

            CREATE TABLE Produtos (
                id INTEGER PRIMARY KEY,
                nome TEXT NOT NULL,
                preco REAL NOT NULL CHECK (preco >= 0),
                stock INTEGER NOT NULL CHECK (stock >= 0)
            );

            CREATE TABLE Encomendas (
                id INTEGER PRIMARY KEY,
                cliente_id INTEGER NOT NULL,
                data TEXT NOT NULL DEFAULT CURRENT_DATE,

                FOREIGN KEY (cliente_id)
                    REFERENCES Clientes(id)
            );

            CREATE TABLE DetalhesEncomenda (
                id INTEGER PRIMARY KEY,
                encomenda_id INTEGER NOT NULL,
                produto_id INTEGER NOT NULL,
                quantidade INTEGER NOT NULL
                    CHECK (quantidade > 0),
                preco_unitario REAL NOT NULL
                    CHECK (preco_unitario >= 0),

                FOREIGN KEY (encomenda_id)
                    REFERENCES Encomendas(id),

                FOREIGN KEY (produto_id)
                    REFERENCES Produtos(id),

                UNIQUE (encomenda_id, produto_id)
            );

            INSERT INTO Clientes (nome, email)
            VALUES
                ('Ana Silva', 'ana@example.com'),
                ('Miguel Santos', 'miguel@example.com'),
                ('Beatriz Costa', 'beatriz@example.com');

            INSERT INTO Produtos (nome, preco, stock)
            VALUES
                ('Teclado', 24.90, 15),
                ('Rato', 14.90, 25),
                ('Monitor', 149.90, 8),
                ('SSD 1 TB', 79.90, 12),
                ('Webcam', 39.90, 6);
        `);

        return db;

    } catch (erro) {

        db.close();

        throw erro;

    }
}


// Converter resultados SQL em objetos JavaScript

function consultar(db, sql, parametros = []) {

    const stmt = db.prepare(sql);

    try {

        stmt.bind(parametros);

        const resultados = [];

        while (stmt.step()) {

            resultados.push(stmt.getAsObject());

        }

        return resultados;

    } finally {

        stmt.free();

    }
}


// Consultar clientes

export function obterClientes(db) {

    return consultar(db, `
        SELECT *
        FROM Clientes
        ORDER BY id;
    `);
}


// Consultar produtos

export function obterProdutos(db) {

    return consultar(db, `
        SELECT *
        FROM Produtos
        ORDER BY id;
    `);
}


// Consultar encomendas

export function obterEncomendas(db) {

    return consultar(db, `
        SELECT
            e.id,
            e.data,
            c.nome AS cliente,
            p.nome AS produto,
            d.quantidade,
            d.preco_unitario,
            ROUND(
                d.quantidade * d.preco_unitario, 2
            ) AS total

        FROM Encomendas e

        INNER JOIN Clientes c
            ON e.cliente_id = c.id

        INNER JOIN DetalhesEncomenda d
            ON e.id = d.encomenda_id

        INNER JOIN Produtos p
            ON d.produto_id = p.id

        ORDER BY e.id DESC;
    `);
}


// Obter indicadores da loja

export function obterIndicadores(db) {

    return consultar(db, `
        SELECT

            (SELECT COUNT(*) FROM Clientes)
                AS total_clientes,

            (SELECT COUNT(*) FROM Produtos)
                AS total_produtos,

            (SELECT COUNT(*) FROM Encomendas)
                AS total_encomendas,

            (SELECT COALESCE(SUM(stock), 0)
                FROM Produtos)
                AS total_stock,

            (SELECT ROUND(
                COALESCE(SUM(preco * stock), 0), 2
            ) FROM Produtos)
                AS valor_stock,

            (SELECT ROUND(
                COALESCE(
                    SUM(quantidade * preco_unitario), 0
                ), 2
            ) FROM DetalhesEncomenda)
                AS total_vendas;
    `)[0];
}


// Registar uma encomenda

export function registarEncomenda(
    db,
    clienteId,
    produtoId,
    quantidade
) {

    clienteId = Number(clienteId);
    produtoId = Number(produtoId);
    quantidade = Number(quantidade);

    if (
        !Number.isSafeInteger(clienteId) ||
        clienteId <= 0 ||
        !Number.isSafeInteger(produtoId) ||
        produtoId <= 0 ||
        !Number.isSafeInteger(quantidade) ||
        quantidade <= 0
    ) {

        return {
            sucesso: false,
            mensagem: "Dados ou quantidade inválidos."
        };

    }

    let transacaoAtiva = false;

    try {

        db.run("BEGIN TRANSACTION;");

        transacaoAtiva = true;


        // Verificar o cliente

        const cliente = consultar(
            db,
            "SELECT id FROM Clientes WHERE id = ?;",
            [clienteId]
        )[0];

        if (!cliente) {

            throw new Error("Cliente inexistente.");

        }


        // Verificar o produto

        const produto = consultar(
            db,
            "SELECT * FROM Produtos WHERE id = ?;",
            [produtoId]
        )[0];

        if (!produto) {

            throw new Error("Produto inexistente.");

        }

        if (quantidade > produto.stock) {

            throw new Error("Stock insuficiente.");

        }


        // Criar a encomenda

        db.run(
            `INSERT INTO Encomendas (cliente_id)
             VALUES (?);`,
            [clienteId]
        );

        const encomendaId = consultar(
            db,
            "SELECT last_insert_rowid() AS id;"
        )[0].id;


        // Criar o detalhe da encomenda

        db.run(
            `INSERT INTO DetalhesEncomenda
                (
                    encomenda_id,
                    produto_id,
                    quantidade,
                    preco_unitario
                )
             VALUES (?, ?, ?, ?);`,

            [
                encomendaId,
                produtoId,
                quantidade,
                produto.preco
            ]
        );


        // Atualizar o stock

        db.run(
            `UPDATE Produtos
             SET stock = stock - ?
             WHERE id = ?
               AND stock >= ?;`,

            [
                quantidade,
                produtoId,
                quantidade
            ]
        );

        if (db.getRowsModified() !== 1) {

            throw new Error(
                "Não foi possível atualizar o stock."
            );

        }


        // Confirmar todas as operações

        db.run("COMMIT;");

        transacaoAtiva = false;

        return {
            sucesso: true,
            mensagem: "Encomenda registada com sucesso.",
            encomendaId,
            total: Math.round(
                quantidade * produto.preco * 100
            ) / 100
        };

    } catch (erro) {

        // Anular todas as alterações

        if (transacaoAtiva) {

            db.run("ROLLBACK;");

        }

        return {
            sucesso: false,
            mensagem: erro.message
        };

    }
}