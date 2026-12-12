
import { criarBaseDados } from "./motorSQL";

// Criar e inicializar a base de dados
export async function criarBaseCRUD() {
    const db = await criarBaseDados();

    try {
        db.run(`
            CREATE TABLE Produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                preco REAL NOT NULL CHECK (preco > 0),
                stock INTEGER NOT NULL CHECK (stock >= 0)
            );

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

// Validar os dados de um produto
function validarProduto(produto) {
    const nome = String(produto.nome ?? "").trim();
    const preco = Number(produto.preco);
    const stock = Number(produto.stock);

    if (!nome) {
        throw new Error("O nome do produto é obrigatório.");
    }

    if (
        String(produto.preco ?? "").trim() === "" ||
        !Number.isFinite(preco) ||
        preco <= 0 ||
        Math.round(preco * 100) <= 0 ||
        !Number.isSafeInteger(Math.round(preco * 100)) ||
        Math.abs(preco * 100 - Math.round(preco * 100)) > 0.000001
    ) {
        throw new Error(
            "O preço deve ser positivo e ter, no máximo, duas casas decimais."
        );
    }

    if (
        String(produto.stock ?? "").trim() === "" ||
        !Number.isSafeInteger(stock) ||
        stock < 0
    ) {
        throw new Error(
            "O stock deve ser um número inteiro não negativo."
        );
    }

    return { nome, preco, stock };
}

// READ — Consultar produtos
export function consultarProdutos(db) {
    const resultado = db.exec(`
        SELECT id, nome, preco, stock
        FROM Produtos
        ORDER BY id;
    `);

    if (resultado.length === 0) {
        return [];
    }

    return resultado[0].values.map(
        ([id, nome, preco, stock]) => ({
            id,
            nome,
            preco,
            stock
        })
    );
}

// CREATE — Inserir produto
export function inserirProduto(db, produto) {
    const dados = validarProduto(produto);

    const sql = `
        INSERT INTO Produtos (nome, preco, stock)
        VALUES (?, ?, ?);
    `;

    const parametros = [
        dados.nome,
        dados.preco,
        dados.stock
    ];

    db.run(sql, parametros);

    return {
        sql: sql.trim(),
        parametros,
        mensagem: "Produto inserido com sucesso."
    };
}

// UPDATE — Atualizar produto
export function atualizarProduto(db, id, produto) {
    const dados = validarProduto(produto);

    const sql = `
        UPDATE Produtos
        SET nome = ?, preco = ?, stock = ?
        WHERE id = ?;
    `;

    const parametros = [
        dados.nome,
        dados.preco,
        dados.stock,
        id
    ];

    db.run(sql, parametros);

    if (db.getRowsModified() === 0) {
        throw new Error("Produto não encontrado.");
    }

    return {
        sql: sql.trim(),
        parametros,
        mensagem: "Produto atualizado com sucesso."
    };
}

// DELETE — Eliminar produto
export function eliminarProduto(db, id) {
    const sql = `
        DELETE FROM Produtos
        WHERE id = ?;
    `;

    const parametros = [id];

    db.run(sql, parametros);

    if (db.getRowsModified() === 0) {
        throw new Error("Produto não encontrado.");
    }

    return {
        sql: sql.trim(),
        parametros,
        mensagem: "Produto eliminado com sucesso."
    };
}

// Indicadores de gestão calculados através de SQL
export function obterIndicadores(db) {
    const resultado = db.exec(`
        SELECT
            COUNT(*) AS produtos,
            COALESCE(SUM(stock), 0) AS unidades,
            ROUND(COALESCE(SUM(preco * stock), 0), 2)
                AS valorStock
        FROM Produtos;
    `);

    const [produtos, unidades, valorStock] =
        resultado[0].values[0];

    return {
        produtos,
        unidades,
        valorStock
    };
}
