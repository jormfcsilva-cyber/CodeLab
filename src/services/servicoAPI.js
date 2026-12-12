
import { criarBaseDados } from "./motorSQL";
import { codigosHTTP } from "../data/restAPI";

// Criar e inicializar a base de dados da API
export async function criarBaseDadosAPI() {
    const db = await criarBaseDados();

    try {
        db.run(`
            CREATE TABLE Produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome VARCHAR(100) NOT NULL,
                preco REAL NOT NULL CHECK (preco >= 0),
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

// Construir uma resposta HTTP simulada
function criarResposta(status, dados = null, sql = "", headers = {}) {
    return {
        status,
        statusText: codigosHTTP[status] || "Unknown",
        sucesso: status >= 200 && status < 300,
        dados,
        sql,
        headers: {
            ...(dados !== null
                ? { "Content-Type": "application/json" }
                : {}),
            ...headers
        }
    };
}

// Executar uma consulta parametrizada
function consultar(db, sql, parametros = []) {
    const stmt = db.prepare(sql);

    try {
        stmt.bind(parametros);

        const registos = [];

        while (stmt.step()) {
            registos.push(stmt.getAsObject());
        }

        return registos;
    } finally {
        stmt.free();
    }
}

// Consultar todos os produtos
export function listarProdutosAPI(db) {
    return consultar(
        db,
        "SELECT * FROM Produtos ORDER BY id;"
    );
}

// Consultar um produto pelo ID
function procurarProduto(db, id) {
    const resultados = consultar(
        db,
        "SELECT * FROM Produtos WHERE id = ?;",
        [id]
    );

    return resultados[0] || null;
}

// Validar os dados recebidos
function validarProduto(dados) {
    if (
        !dados ||
        typeof dados !== "object" ||
        Array.isArray(dados)
    ) {
        return "O corpo do pedido deve ser um objeto JSON.";
    }

    if (
        typeof dados.nome !== "string" ||
        dados.nome.trim() === "" ||
        dados.nome.trim().length > 100
    ) {
        return "O nome do produto é inválido.";
    }

    if (
        typeof dados.preco !== "number" ||
        !Number.isFinite(dados.preco) ||
        dados.preco < 0
    ) {
        return "O preço deve ser um número não negativo.";
    }

    if (
        !Number.isSafeInteger(dados.stock) ||
        dados.stock < 0
    ) {
        return "O stock deve ser um número inteiro não negativo.";
    }

    return null;
}

// Processar um pedido REST
export function processarPedidoAPI(
    db,
    metodo,
    endpoint,
    corpo = ""
) {
    if (!db) {
        return criarResposta(500, {
            erro: "Base de dados não inicializada."
        });
    }

    metodo = metodo.trim().toUpperCase();
    endpoint = endpoint.trim();

    // Identificar o recurso e o ID
    const rota = endpoint.match(
        /^\/api\/produtos(?:\/([1-9]\d*))?\/?$/
    );

    if (!rota) {
        return criarResposta(404, {
            erro: "Endpoint não encontrado."
        });
    }

    const id = rota[1] ? Number(rota[1]) : null;

    if (id !== null && !Number.isSafeInteger(id)) {
        return criarResposta(400, {
            erro: "Identificador inválido."
        });
    }

    // Métodos permitidos em cada endpoint
    const permitidos = id === null
        ? ["GET", "POST"]
        : ["GET", "PUT", "DELETE"];

    if (!permitidos.includes(metodo)) {
        return criarResposta(
            405,
            { erro: "Método não permitido neste endpoint." },
            "",
            { Allow: permitidos.join(", ") }
        );
    }

    try {
        // GET — Consultar
        if (metodo === "GET") {
            if (id === null) {
                const sql =
                    "SELECT * FROM Produtos ORDER BY id;";

                return criarResposta(
                    200,
                    listarProdutosAPI(db),
                    sql
                );
            }

            const sql =
                "SELECT * FROM Produtos WHERE id = ?;";

            const produto = procurarProduto(db, id);

            if (!produto) {
                return criarResposta(404, {
                    erro: "Produto não encontrado."
                }, sql);
            }

            return criarResposta(200, produto, sql);
        }

        // Verificar se o recurso existe
        if (
            (metodo === "PUT" || metodo === "DELETE") &&
            !procurarProduto(db, id)
        ) {
            return criarResposta(404, {
                erro: "Produto não encontrado."
            });
        }

        // DELETE — Eliminar
        if (metodo === "DELETE") {
            const sql =
                "DELETE FROM Produtos WHERE id = ?;";

            db.run(sql, [id]);

            return criarResposta(204, null, sql);
        }

        // Interpretar o corpo JSON
        let dados;

        try {
            dados = JSON.parse(corpo);
        } catch {
            return criarResposta(400, {
                erro: "JSON inválido."
            });
        }

        const erroValidacao = validarProduto(dados);

        if (erroValidacao) {
            return criarResposta(400, {
                erro: erroValidacao
            });
        }

        const nome = dados.nome.trim();
        const preco = dados.preco;
        const stock = dados.stock;

        // POST — Criar
        if (metodo === "POST") {
            const sql = `
INSERT INTO Produtos (nome, preco, stock)
VALUES (?, ?, ?);`.trim();

            db.run(sql, [nome, preco, stock]);

            const resultado = consultar(
                db,
                "SELECT last_insert_rowid() AS id;"
            );

            const novoId = resultado[0].id;

            return criarResposta(
                201,
                procurarProduto(db, novoId),
                sql,
                { Location: `/api/produtos/${novoId}` }
            );
        }

        // PUT — Atualizar
        if (metodo === "PUT") {
            const sql = `
UPDATE Produtos
SET nome = ?, preco = ?, stock = ?
WHERE id = ?;`.trim();

            db.run(sql, [nome, preco, stock, id]);

            return criarResposta(
                200,
                procurarProduto(db, id),
                sql
            );
        }

    } catch (erro) {
        console.error("Erro no API Lab:", erro);

        return criarResposta(500, {
            erro: "Erro interno ao executar a operação."
        });
    }
}
