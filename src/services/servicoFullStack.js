import { criarBaseDados } from "./motorSQL";

import { validarProduto } from "./servicoSeguranca";

import {
    produtosIniciais,
    codigosHTTP
} from "../data/aplicacaoFullStack";


// Inicialização da base de dados

export async function criarBDFullStack() {
    const db = await criarBaseDados();

    try {
        db.run(`
            CREATE TABLE Produtos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nome TEXT NOT NULL,
                preco REAL NOT NULL CHECK (preco > 0),
                stock INTEGER NOT NULL CHECK (
                    stock >= 0 AND
                    typeof(stock) = 'integer'
                )
            );
        `);

        produtosIniciais.forEach(produto => {
            db.run(
                `INSERT INTO Produtos
                    (id, nome, preco, stock)
                 VALUES (?, ?, ?, ?);`,
                [
                    produto.id,
                    produto.nome,
                    produto.preco,
                    produto.stock
                ]
            );
        });

        return db;

    } catch (erro) {
        db.close();
        throw erro;
    }
}


// Converter resultados SQLite em objetos

function converterResultados(resultados) {
    if (resultados.length === 0) {
        return [];
    }

    const { columns, values } = resultados[0];

    return values.map(linha =>
        Object.fromEntries(
            columns.map((coluna, indice) => [
                coluna,
                linha[indice]
            ])
        )
    );
}


// Consultar todos os produtos

export function listarProdutosFullStack(db) {
    return converterResultados(
        db.exec("SELECT * FROM Produtos ORDER BY id;")
    );
}


// Consultar um produto pelo ID

function obterProduto(db, id) {
    const resultados = db.exec(
        "SELECT * FROM Produtos WHERE id = ?;",
        [id]
    );

    return converterResultados(resultados)[0] ?? null;
}


// Processar um pedido à API simulada

export function executarPedidoFullStack(
    db,
    metodo,
    formulario = {}
) {
    const id = Number(formulario.id);

    const endpoint =
        metodo === "PUT" || metodo === "DELETE"
            ? `/api/produtos/${formulario.id}`
            : "/api/produtos";

    const corpoPedido =
        metodo === "POST" || metodo === "PUT"
            ? {
                nome: formulario.nome,
                preco: formulario.preco,
                stock: formulario.stock
            }
            : null;

    let sql = "";
    let parametros = [];
    let sqlExecutado = false;

    const inicio = performance.now();

    // Construir a resposta do laboratório

    function responder(codigo, dados, mensagem) {
        return {
            sucesso: codigo >= 200 && codigo < 300,

            pedido: {
                metodo,
                endpoint,
                corpo: corpoPedido
            },

            backend: {
                mensagem
            },

            baseDados: {
                sql,
                parametros,
                executado: sqlExecutado
            },

            resposta: {
                codigo,
                estado: codigosHTTP[codigo],
                corpo: dados
            },

            duracao: Number(
                (performance.now() - inicio).toFixed(2)
            )
        };
    }

    try {

        // GET — Consultar produtos

        if (metodo === "GET") {
            sql = "SELECT * FROM Produtos ORDER BY id;";

            const dados = converterResultados(
                db.exec(sql)
            );

            sqlExecutado = true;

            return responder(
                200,
                dados,
                "Consulta executada com sucesso."
            );
        }


        // Validar os métodos suportados

        if (!["POST", "PUT", "DELETE"].includes(metodo)) {
            return responder(
                405,
                { erro: "Método não permitido." },
                "Pedido rejeitado."
            );
        }


        // Validar ID nas operações PUT e DELETE

        if (metodo === "PUT" || metodo === "DELETE") {
            if (!Number.isSafeInteger(id) || id <= 0) {
                return responder(
                    400,
                    { erro: "ID inválido." },
                    "Validação do identificador falhou."
                );
            }
        }


        // Validar dados nas operações POST e PUT

        let produto;

        if (metodo === "POST" || metodo === "PUT") {
            const validacao = validarProduto(formulario);

            if (!validacao.valido) {
                return responder(
                    400,
                    { erros: validacao.erros },
                    "Dados rejeitados pelo backend."
                );
            }

            produto = validacao.dados;
        }


        // POST — Criar produto

        if (metodo === "POST") {
            sql = `INSERT INTO Produtos
    (nome, preco, stock)
VALUES (?, ?, ?);`;

            parametros = [
                produto.nome,
                produto.preco,
                produto.stock
            ];

            db.run(sql, parametros);

            sqlExecutado = true;

            const novoId = db.exec(
                "SELECT last_insert_rowid();"
            )[0].values[0][0];

            return responder(
                201,
                obterProduto(db, novoId),
                "Produto criado com sucesso."
            );
        }


        // PUT — Atualizar produto

        if (metodo === "PUT") {
            sql = `UPDATE Produtos
SET nome = ?, preco = ?, stock = ?
WHERE id = ?;`;

            parametros = [
                produto.nome,
                produto.preco,
                produto.stock,
                id
            ];

            db.run(sql, parametros);

            sqlExecutado = true;

            if (db.getRowsModified() === 0) {
                return responder(
                    404,
                    { erro: "Produto não encontrado." },
                    "Não existe um produto com esse ID."
                );
            }

            return responder(
                200,
                obterProduto(db, id),
                "Produto atualizado com sucesso."
            );
        }


        // DELETE — Eliminar produto

        if (metodo === "DELETE") {
            sql = "DELETE FROM Produtos WHERE id = ?;";

            parametros = [id];

            db.run(sql, parametros);

            sqlExecutado = true;

            if (db.getRowsModified() === 0) {
                return responder(
                    404,
                    { erro: "Produto não encontrado." },
                    "Não existe um produto com esse ID."
                );
            }

            return responder(
                204,
                null,
                "Produto eliminado com sucesso."
            );
        }

    } catch (erro) {
        console.error("Full Stack Lab:", erro);

        return responder(
            500,
            { erro: "Erro interno da aplicação." },
            "Ocorreu uma exceção durante a operação."
        );
    }
}