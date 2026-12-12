import { criarBaseDados } from "./motorSQL";

// Inicializar a base de dados do laboratório
export async function criarBDSeguranca() {
    const db = await criarBaseDados();

    try {
        db.run(`
            CREATE TABLE Produtos (
                id INTEGER PRIMARY KEY,
                nome TEXT NOT NULL,
                preco REAL NOT NULL CHECK (preco > 0),
                stock INTEGER NOT NULL CHECK (stock >= 0)
            );

            INSERT INTO Produtos VALUES
                (1, 'Teclado', 24.90, 15),
                (2, 'Rato', 14.90, 25),
                (3, 'Monitor', 149.90, 8),
                (4, 'SSD 1 TB', 79.90, 12),
                (5, 'Webcam', 39.90, 6);
        `);

        return db;

    } catch (erro) {
        db.close();
        throw erro;
    }
}

// Consultar todos os produtos
export function listarProdutos(db) {
    const resultados = db.exec(`
        SELECT * FROM Produtos ORDER BY id;
    `);

    return converterResultados(resultados);
}

// Consulta SQL parametrizada
export function pesquisarProduto(db, nome) {
    const sql = `
        SELECT * FROM Produtos
        WHERE nome = ?;
    `;

    const resultados = db.exec(sql, [String(nome)]);

    return {
        sucesso: true,
        sql,
        parametros: [String(nome)],
        dados: converterResultados(resultados)
    };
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

// Validação dos dados de um produto
export function validarProduto(produto) {
    const erros = [];

    const nome = String(produto.nome ?? "").trim();
    const precoTexto = String(produto.preco ?? "").trim();
    const stockTexto = String(produto.stock ?? "").trim();

    const preco = Number(precoTexto);
    const stock = Number(stockTexto);

    if (nome.length === 0) {
        erros.push("O nome é obrigatório.");
    }

    if (nome.length > 100) {
        erros.push("O nome não pode exceder 100 caracteres.");
    }

    if (
        precoTexto === "" ||
        !Number.isFinite(preco) ||
        preco <= 0
    ) {
        erros.push("O preço deve ser válido e positivo.");
    }

    if (
        stockTexto === "" ||
        !Number.isSafeInteger(stock) ||
        stock < 0
    ) {
        erros.push("O stock deve ser um inteiro não negativo.");
    }

    return {
        valido: erros.length === 0,
        erros,
        dados: { nome, preco, stock }
    };
}

// Política de permissões do laboratório
const permissoes = {
    cliente: ["consultar"],
    funcionario: ["consultar", "criar", "atualizar"],
    admin: ["consultar", "criar", "atualizar", "eliminar"]
};

// Verificar autorização
export function verificarPermissao(perfil, operacao) {
    const permitido =
        Object.hasOwn(permissoes, perfil) &&
        permissoes[perfil].includes(operacao);

    return {
        autorizado: permitido,
        codigo: permitido ? 200 : 403,
        mensagem: permitido
            ? "Operação autorizada."
            : "Acesso proibido."
    };
}

// Simular situações de erro
export function simularOperacao(situacao) {
    let resposta;
    let recursoLibertado = false;

    try {
        switch (situacao) {
            case "ligacao":
                throw Object.assign(
                    new Error("Falha de ligação à base de dados."),
                    { codigo: 503 }
                );

            case "dados":
                throw Object.assign(
                    new Error("Dados inválidos."),
                    { codigo: 400 }
                );

            case "inexistente":
                throw Object.assign(
                    new Error("Recurso não encontrado."),
                    { codigo: 404 }
                );

            case "inesperado":
                throw new Error("Erro inesperado.");

            default:
                resposta = {
                    sucesso: true,
                    codigo: 200,
                    mensagem: "Operação concluída com sucesso."
                };
        }

    } catch (erro) {
        resposta = {
            sucesso: false,
            codigo: erro.codigo ?? 500,
            mensagem: erro.codigo
                ? erro.message
                : "Erro interno da aplicação."
        };

    } finally {
        // Representação didática da libertação de recursos
        recursoLibertado = true;
    }

    return {
        ...resposta,
        recursoLibertado
    };
}

// Criar um registo de log
let sequenciaLog = 0;

export function criarLog(nivel, mensagem) {
    return {
        id: ++sequenciaLog,
        data: new Date().toISOString(),
        nivel,
        mensagem
    };
}