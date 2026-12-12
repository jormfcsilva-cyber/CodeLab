import {
    FaShieldAlt,
    FaCheckDouble,
    FaUserLock,
    FaExclamationTriangle,
    FaFileAlt,
    FaKey
} from "react-icons/fa";

export const experienciasSeguranca = [
    {
        id: "sql",
        titulo: "SQL Injection",
        descricao: "Proteção através de consultas parametrizadas.",
        icone: FaShieldAlt
    },
    {
        id: "validacao",
        titulo: "Validação de dados",
        descricao: "Verificação dos dados introduzidos.",
        icone: FaCheckDouble
    },
    {
        id: "permissoes",
        titulo: "Autenticação e autorização",
        descricao: "Perfis de utilizador e controlo de acesso.",
        icone: FaUserLock
    },
    {
        id: "excecoes",
        titulo: "Tratamento de exceções",
        descricao: "Deteção e tratamento de erros.",
        icone: FaExclamationTriangle
    },
    {
        id: "logs",
        titulo: "Registo de acontecimentos",
        descricao: "Monitorização e diagnóstico da aplicação.",
        icone: FaFileAlt
    },
    {
        id: "credenciais",
        titulo: "Proteção de credenciais",
        descricao: "Configuração segura da aplicação.",
        icone: FaKey
    }
];

export const perfisUtilizador = [
    { valor: "cliente", nome: "Cliente" },
    { valor: "funcionario", nome: "Funcionário" },
    { valor: "admin", nome: "Administrador" }
];

export const operacoesSeguranca = [
    { valor: "consultar", nome: "Consultar produtos" },
    { valor: "criar", nome: "Criar produto" },
    { valor: "atualizar", nome: "Atualizar produto" },
    { valor: "eliminar", nome: "Eliminar produto" }
];

export const situacoesErro = [
    { valor: "normal", nome: "Operação normal" },
    { valor: "dados", nome: "Dados inválidos" },
    { valor: "inexistente", nome: "Recurso inexistente" },
    { valor: "ligacao", nome: "Falha de ligação à BD" },
    { valor: "inesperado", nome: "Erro inesperado" }
];

export const exemplosLogs = [
    {
        nivel: "INFO",
        mensagem: "Consulta de produtos executada."
    },
    {
        nivel: "WARNING",
        mensagem: "Tentativa de introdução de dados inválidos."
    },
    {
        nivel: "ERROR",
        mensagem: "Falha na comunicação com a base de dados."
    }
];

export const exemploEnv = `DB_HOST=localhost
DB_PORT=3306
DB_NAME=codelab_shop
DB_USER=codelab_app
DB_PASSWORD=<password_do_servidor>`;

export const exemploGitignore = `node_modules/
dist/
.env
.env.*
!.env.example`;

export const exemploConfiguracao = `import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

export default pool;`;