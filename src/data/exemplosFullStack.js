export const exemplosFullStack = [
    {
        titulo: "1. Estrutura do projeto",
        ficheiro: "Organização de pastas",
        descricao: "Separar o frontend, o backend, a base de dados e a documentação.",
        codigo: `codelab-shop/
|
|-- frontend/
|   |-- src/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |-- .env
|   |-- package.json
|
|-- backend/
|   |-- server.js
|   |-- db.js
|   |-- .env
|   |-- .env.example
|   |-- package.json
|
|-- database/
|   |-- schema.sql
|
|-- docs/
|   |-- testes.md
|
|-- .gitignore
|-- README.md`
    },

    {
        titulo: "2. Instalação",
        ficheiro: "Terminal — PowerShell",
        descricao: "Criar o projeto React com Vite e instalar as dependências do backend.",
        codigo: `mkdir codelab-shop
cd codelab-shop

npm.cmd create vite@latest frontend -- --template react

cd frontend
npm.cmd install
cd ..

mkdir backend
cd backend

npm.cmd init -y
npm.cmd pkg set type=module

npm.cmd install express mysql2 cors dotenv

cd ..
mkdir database
mkdir docs`
    },

    {
        titulo: "3. Base de dados",
        ficheiro: "database/schema.sql",
        descricao: "Criar a base de dados e a tabela de produtos no MySQL ou MariaDB.",
        codigo: `CREATE DATABASE IF NOT EXISTS codelab_shop
CHARACTER SET utf8mb4;

USE codelab_shop;

CREATE TABLE IF NOT EXISTS Produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    CHECK (preco > 0),
    CHECK (stock >= 0)
);

INSERT INTO Produtos (nome, preco, stock)
VALUES
    ('Teclado', 24.90, 15),
    ('Rato', 14.90, 25),
    ('Monitor', 149.90, 8),
    ('SSD 1 TB', 79.90, 12),
    ('Webcam', 39.90, 6);

SELECT * FROM Produtos;`
    },

    {
        titulo: "4. Configuração do backend",
        ficheiro: "backend/.env",
        descricao: "Configurar as variáveis de ambiente. Substituir os valores exemplificativos pelos valores locais.",
        codigo: `PORT=3001
FRONTEND_ORIGIN=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_NAME=codelab_shop
DB_USER=codelab_app
DB_PASSWORD=<password_local>`
    },

    {
        titulo: "5. Ligação ao MySQL",
        ficheiro: "backend/db.js",
        descricao: "Criar um conjunto reutilizável de ligações à base de dados.",
        codigo: `import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10
});

export default pool;`
    },

    {
        titulo: "6. Backend — REST API",
        ficheiro: "backend/server.js",
        descricao: "Implementar as quatro operações CRUD com validação e consultas parametrizadas.",
        codigo: `import "dotenv/config";
import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_ORIGIN
        || "http://localhost:5173"
}));

app.use(express.json({ limit: "16kb" }));

// Tratamento de operações assíncronas

const tratar = fn => (req, res, next) => {
    Promise.resolve()
        .then(() => fn(req, res))
        .catch(next);
};

// Validação de produtos

function validarProduto(dados) {
    if (!dados || typeof dados !== "object") {
        return false;
    }

    return (
        typeof dados.nome === "string" &&
        dados.nome.trim().length > 0 &&
        dados.nome.trim().length <= 100 &&
        typeof dados.preco === "number" &&
        Number.isFinite(dados.preco) &&
        dados.preco >= 0.01 &&
        dados.preco <= 99999999.99 &&
        Math.abs(
            dados.preco * 100 -
            Math.round(dados.preco * 100)
        ) < 0.00001 &&
        Number.isInteger(dados.stock) &&
        dados.stock >= 0 &&
        dados.stock <= 2147483647
    );
}

// Validação do identificador

function validarId(id) {
    return /^\\d+$/.test(id) &&
        Number.isInteger(Number(id)) &&
        Number(id) > 0 &&
        Number(id) <= 2147483647;
}

// GET — Consultar

app.get("/api/produtos", tratar(async (req, res) => {
    const [produtos] = await pool.execute(
        "SELECT * FROM Produtos ORDER BY id"
    );

    res.json(produtos);
}));

// POST — Criar

app.post("/api/produtos", tratar(async (req, res) => {
    if (!validarProduto(req.body)) {
        return res.status(400).json({
            erro: "Dados inválidos."
        });
    }

    const { nome, preco, stock } = req.body;

    const [resultado] = await pool.execute(
        "INSERT INTO Produtos (nome, preco, stock) VALUES (?, ?, ?)",
        [nome.trim(), preco, stock]
    );

    res.status(201).json({
        id: resultado.insertId,
        nome: nome.trim(),
        preco,
        stock
    });
}));

// PUT — Atualizar

app.put("/api/produtos/:id", tratar(async (req, res) => {
    if (!validarId(req.params.id) ||
        !validarProduto(req.body)) {

        return res.status(400).json({
            erro: "Dados ou ID inválidos."
        });
    }

    const id = Number(req.params.id);
    const { nome, preco, stock } = req.body;

    const [resultado] = await pool.execute(
        "UPDATE Produtos SET nome = ?, preco = ?, stock = ? WHERE id = ?",
        [nome.trim(), preco, stock, id]
    );

    if (resultado.affectedRows === 0) {
        const [produtos] = await pool.execute(
            "SELECT id FROM Produtos WHERE id = ?",
            [id]
        );

        if (produtos.length === 0) {
            return res.status(404).json({
                erro: "Produto não encontrado."
            });
        }
    }

    res.json({
        id,
        nome: nome.trim(),
        preco,
        stock
    });
}));

// DELETE — Eliminar

app.delete("/api/produtos/:id", tratar(async (req, res) => {
    if (!validarId(req.params.id)) {
        return res.status(400).json({
            erro: "ID inválido."
        });
    }

    const [resultado] = await pool.execute(
        "DELETE FROM Produtos WHERE id = ?",
        [Number(req.params.id)]
    );

    if (resultado.affectedRows === 0) {
        return res.status(404).json({
            erro: "Produto não encontrado."
        });
    }

    res.status(204).end();
}));

// Rotas inexistentes

app.use((req, res) => {
    res.status(404).json({
        erro: "Endpoint não encontrado."
    });
});

// Tratamento centralizado de erros

app.use((erro, req, res, next) => {
    if (res.headersSent) {
        return next(erro);
    }

    if (erro.type === "entity.parse.failed") {
        return res.status(400).json({
            erro: "JSON inválido."
        });
    }

    if (erro.type === "entity.too.large") {
        return res.status(413).json({
            erro: "Pedido demasiado grande."
        });
    }

    console.error(
        new Date().toISOString(),
        "ERROR",
        erro.code || "Erro interno"
    );

    res.status(500).json({
        erro: "Erro interno da aplicação."
    });
});

const porta = Number(process.env.PORT || 3001);

app.listen(porta, "127.0.0.1", () => {
    console.log("API disponível na porta " + porta);
});`
    },

    {
        titulo: "7. Configuração do frontend",
        ficheiro: "frontend/.env",
        descricao: "Definir o endereço da API. Esta variável é pública e não contém credenciais.",
        codigo: `VITE_API_URL=http://127.0.0.1:3001/api/produtos`
    },

    {
        titulo: "8. Frontend — React",
        ficheiro: "frontend/src/App.jsx",
        descricao: "Implementar a interface e comunicar com a REST API através de fetch().",
        codigo: `import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

const vazio = {
    nome: "",
    preco: "",
    stock: ""
};

async function pedido(url, opcoes) {
    const resposta = await fetch(url, opcoes);

    const dados = resposta.status === 204
        ? null
        : await resposta.json();

    if (!resposta.ok) {
        throw new Error(
            dados?.erro || "Erro no pedido."
        );
    }

    return dados;
}

function App() {
    const [produtos, setProdutos] = useState([]);
    const [formulario, setFormulario] = useState(vazio);
    const [id, setId] = useState(null);
    const [mensagem, setMensagem] = useState("");
    const [ocupado, setOcupado] = useState(false);

    async function carregarProdutos() {
        const dados = await pedido(API);
        setProdutos(dados);
    }

    useEffect(() => {
        carregarProdutos().catch(erro => {
            setMensagem(erro.message);
        });
    }, []);

    function alterarCampo(e) {
        const { name, value } = e.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: value
        }));
    }

    function limparFormulario() {
        setFormulario(vazio);
        setId(null);
    }

    async function guardar(e) {
        e.preventDefault();
        setOcupado(true);
        setMensagem("");

        try {
            const produto = {
                nome: formulario.nome,
                preco: Number(formulario.preco),
                stock: Number(formulario.stock)
            };

            await pedido(
                id === null ? API : API + "/" + id,
                {
                    method: id === null ? "POST" : "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(produto)
                }
            );

            limparFormulario();

            await carregarProdutos();

            setMensagem("Produto guardado.");

        } catch (erro) {
            setMensagem(erro.message);

        } finally {
            setOcupado(false);
        }
    }

    function editar(produto) {
        setId(produto.id);

        setFormulario({
            nome: produto.nome,
            preco: String(produto.preco),
            stock: String(produto.stock)
        });
    }

    async function eliminar(produtoId) {
        if (!window.confirm("Eliminar produto?")) {
            return;
        }

        setOcupado(true);
        setMensagem("");

        try {
            await pedido(API + "/" + produtoId, {
                method: "DELETE"
            });

            if (id === produtoId) {
                limparFormulario();
            }

            await carregarProdutos();

            setMensagem("Produto eliminado.");

        } catch (erro) {
            setMensagem(erro.message);

        } finally {
            setOcupado(false);
        }
    }

    return (
        <main>
            <h1>CodeLab Shop</h1>

            <h2>
                {id === null
                    ? "Novo produto"
                    : "Editar produto"}
            </h2>

            <form onSubmit={guardar}>
                <fieldset disabled={ocupado}>
                    <label>
                        Nome
                        <input
                            name="nome"
                            value={formulario.nome}
                            onChange={alterarCampo}
                            maxLength={100}
                            required
                        />
                    </label>

                    <label>
                        Preço
                        <input
                            name="preco"
                            type="number"
                            min="0.01"
                            max="99999999.99"
                            step="0.01"
                            value={formulario.preco}
                            onChange={alterarCampo}
                            required
                        />
                    </label>

                    <label>
                        Stock
                        <input
                            name="stock"
                            type="number"
                            min="0"
                            max="2147483647"
                            step="1"
                            value={formulario.stock}
                            onChange={alterarCampo}
                            required
                        />
                    </label>

                    <button type="submit">
                        Guardar
                    </button>

                    <button
                        type="button"
                        onClick={limparFormulario}
                    >
                        Cancelar
                    </button>
                </fieldset>
            </form>

            <p role="status">{mensagem}</p>

            <h2>Produtos</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Stock</th>
                        <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {produtos.map(produto => (
                        <tr key={produto.id}>
                            <td>{produto.id}</td>
                            <td>{produto.nome}</td>
                            <td>
                                {Number(produto.preco)
                                    .toFixed(2)} €
                            </td>
                            <td>{produto.stock}</td>
                            <td>
                                <button
                                    disabled={ocupado}
                                    onClick={() =>
                                        editar(produto)
                                    }
                                >
                                    Editar
                                </button>

                                <button
                                    disabled={ocupado}
                                    onClick={() =>
                                        eliminar(produto.id)
                                    }
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </main>
    );
}

export default App;`
    },

    {
        titulo: "9. Proteção de ficheiros",
        ficheiro: ".gitignore",
        descricao: "Impedir a publicação de dependências, ficheiros gerados e configurações privadas.",
        codigo: `node_modules/
dist/
.env
.env.*
!.env.example
*.log`
    },

    {
        titulo: "10. Executar a aplicação",
        ficheiro: "Terminal — PowerShell",
        descricao: "Executar o backend e o frontend em dois terminais diferentes, com o MySQL em funcionamento.",
        codigo: `# Terminal 1 — Backend

cd backend
node server.js

# Terminal 2 — Frontend
# A partir da pasta codelab-shop

cd frontend
npm.cmd run dev

# Frontend:
# http://localhost:5173

# REST API:
# http://127.0.0.1:3001/api/produtos`
    }
];

export const fasesProjetoFullStack = [
    {
        fase: "1. Planeamento",
        objetivo: "Definir o problema, objetivos, utilizadores e funcionalidades.",
        evidencias: "Requisitos, casos de utilização e diagrama de Gantt."
    },
    {
        fase: "2. Arquitetura",
        objetivo: "Selecionar tecnologias e organizar as camadas da aplicação.",
        evidencias: "Diagrama de arquitetura e estrutura de pastas."
    },
    {
        fase: "3. Base de dados",
        objetivo: "Modelar e implementar a estrutura de dados.",
        evidencias: "Modelo ER, modelo relacional e script SQL."
    },
    {
        fase: "4. Backend",
        objetivo: "Implementar a lógica de negócio e os endpoints.",
        evidencias: "API, validação, consultas parametrizadas e testes."
    },
    {
        fase: "5. Frontend",
        objetivo: "Desenvolver a interface e a interação com o utilizador.",
        evidencias: "Protótipos, componentes, formulários e navegação."
    },
    {
        fase: "6. Integração",
        objetivo: "Estabelecer a comunicação entre todas as camadas.",
        evidencias: "Pedidos HTTP, respostas JSON e testes CRUD."
    },
    {
        fase: "7. Segurança e testes",
        objetivo: "Verificar a fiabilidade e proteger os dados.",
        evidencias: "Matriz de permissões, plano de testes e logs."
    },
    {
        fase: "8. Publicação e documentação",
        objetivo: "Preparar a aplicação para utilização e apresentação.",
        evidencias: "README, manual de utilização, relatório e demonstração."
    }
];