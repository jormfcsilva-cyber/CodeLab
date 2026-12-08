import {
    FaDatabase,
    FaSitemap,
    FaTable,
    FaFileCode,
    FaTerminal,
    FaShoppingCart
} from "react-icons/fa";

import ModuloEmDesenvolvimento
    from "../components/ModuloEmDesenvolvimento";

const temas = [
    {
        id: 1,
        titulo: "Conceitos fundamentais",
        descricao: "Dados, informação, bases de dados e SGBD.",
        icone: FaDatabase
    },
    {
        id: 2,
        titulo: "Modelo Entidade-Relacionamento",
        descricao: "Entidades, atributos, relações e cardinalidades.",
        icone: FaSitemap
    },
    {
        id: 3,
        titulo: "Modelo relacional",
        descricao: "Tabelas, chaves primárias, chaves estrangeiras e normalização.",
        icone: FaTable
    },
    {
        id: 4,
        titulo: "Linguagem SQL — DDL",
        descricao: "Criação, alteração e eliminação de estruturas.",
        icone: FaFileCode
    },
    {
        id: 5,
        titulo: "Linguagem SQL — DML",
        descricao: "Consulta, inserção, atualização e eliminação de dados.",
        icone: FaTerminal
    },
    {
        id: 6,
        titulo: "Aplicação prática",
        descricao: "Modelação e criação da base de dados do CodeLab Shop.",
        icone: FaShoppingCart
    }
];

function BasesDados() {

    return (

        <ModuloEmDesenvolvimento
            titulo="Bases de Dados"
            subtitulo="Modelação de dados e linguagem SQL"
            descricao="Aprende a modelar, criar, consultar e manipular bases de dados relacionais."
            icone={FaDatabase}
            temas={temas}
        />

    );
}

export default BasesDados;