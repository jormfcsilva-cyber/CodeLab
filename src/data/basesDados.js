
import {
    FaDatabase,
    FaSitemap,
    FaTable,
    FaFileCode,
    FaTerminal,
    FaShoppingCart
} from "react-icons/fa";

const temasBasesDados = [
    {
        id: 1,
        titulo: "Conceitos fundamentais",
        descricao: "Dados, informação, bases de dados e SGBD.",
        icone: FaDatabase,
        caminho: "/bases-dados/conceitos-fundamentais",
        disponivel: true
    },
    {
        id: 2,
        titulo: "Modelo Entidade-Relacionamento",
        descricao: "Entidades, atributos, relações e cardinalidades.",
        icone: FaSitemap,
        caminho: "/bases-dados/modelo-er",
        disponivel: true
    },
    {
        id: 3,
        titulo: "Modelo relacional",
        descricao: "Tabelas, chaves primárias, chaves estrangeiras e normalização.",
        icone: FaTable,
        caminho: "/bases-dados/modelo-relacional",
        disponivel: true
    },
    {
        id: 4,
        titulo: "Linguagem SQL — DDL",
        descricao: "Criação, alteração e eliminação de estruturas.",
        icone: FaFileCode,
        caminho: "/bases-dados/sql-ddl",
        disponivel: true
    },
    {
        id: 5,
        titulo: "Linguagem SQL — DML",
        descricao: "Consulta, inserção, atualização e eliminação de dados.",
        icone: FaTerminal,
        caminho: "/bases-dados/sql-dml",
        disponivel: false
    },
    {
        id: 6,
        titulo: "Aplicação prática",
        descricao: "Modelação e criação da base de dados do CodeLab Shop.",
        icone: FaShoppingCart,
        caminho: "/bases-dados/aplicacao-pratica",
        disponivel: false
    }
];

export default temasBasesDados;
