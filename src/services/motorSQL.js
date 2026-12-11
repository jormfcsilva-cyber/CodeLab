import initSqlJs from "sql.js";
import sqlWasm from "sql.js/dist/sql-wasm.wasm?url";

let promessaSQL = null;

// Inicializar o motor SQLite
export async function inicializarSQL() {
    if (!promessaSQL) {
        promessaSQL = initSqlJs({
            locateFile: () => sqlWasm
        }).catch((erro) => {
            promessaSQL = null;
            throw erro;
        });
    }

    return promessaSQL;
}

// Criar uma nova base de dados
export async function criarBaseDados() {
    const SQL = await inicializarSQL();

    const db = new SQL.Database();

    // Ativar a integridade referencial
    db.run("PRAGMA foreign_keys = ON;");

    return db;
}

// Executar instruções SQL
export function executarSQL(db, comando) {
    if (!db) {
        return {
            sucesso: false,
            mensagem: "Base de dados não inicializada.",
            resultados: []
        };
    }

    if (!comando.trim()) {
        return {
            sucesso: false,
            mensagem: "Introduz uma instrução SQL.",
            resultados: []
        };
    }

    try {
        const resultados = db.exec(comando);

        return {
            sucesso: true,
            mensagem: "SQL executado com sucesso.",
            resultados
        };
    } catch (erro) {
        return {
            sucesso: false,
            mensagem: erro.message,
            resultados: []
        };
    }
}

// Obter as tabelas existentes
export function listarTabelas(db) {
    const resultado = db.exec(`
        SELECT name
        FROM sqlite_master
        WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%'
        ORDER BY name;
    `);

    return resultado.length > 0
        ? resultado[0].values.map(linha => linha[0])
        : [];
}

// Consultar a estrutura de uma tabela
export function obterEstruturaTabela(db, tabela) {
    const nomeSeguro = tabela.replace(/"/g, '""');

    const resultado = db.exec(
        `PRAGMA table_info("${nomeSeguro}");`
    );

    return resultado.length > 0
        ? resultado[0]
        : { columns: [], values: [] };
}

// Consultar as chaves estrangeiras
export function obterChavesEstrangeiras(db, tabela) {
    const nomeSeguro = tabela.replace(/"/g, '""');

    const resultado = db.exec(
        `PRAGMA foreign_key_list("${nomeSeguro}");`
    );

    return resultado.length > 0
        ? resultado[0]
        : { columns: [], values: [] };
}

// Encerrar a base de dados
export function fecharBaseDados(db) {
    if (db) {
        db.close();
    }
}