import {
    FaBrain,
    FaProjectDiagram,
    FaPython,
    FaCubes,
    FaSitemap,
    FaDatabase,
    FaLaptopCode
} from "react-icons/fa";

import ModuloEmDesenvolvimento
    from "../components/ModuloEmDesenvolvimento";

const temas = [
    {
        id: 1,
        titulo: "Algoritmos e lógica",
        descricao: "Resolução de problemas e desenvolvimento do raciocínio lógico.",
        icone: FaProjectDiagram
    },
    {
        id: 2,
        titulo: "Programação em Python",
        descricao: "Exercícios de programação com diferentes níveis de dificuldade.",
        icone: FaPython
    },
    {
        id: 3,
        titulo: "Desafios de POO",
        descricao: "Criação de classes e aplicação dos quatro pilares da POO.",
        icone: FaCubes
    },
    {
        id: 4,
        titulo: "Modelação de dados",
        descricao: "Construção de diagramas ER e modelos relacionais.",
        icone: FaSitemap
    },
    {
        id: 5,
        titulo: "Desafios SQL",
        descricao: "Consultas SQL e resolução de problemas com bases de dados.",
        icone: FaDatabase
    },
    {
        id: 6,
        titulo: "Miniprojetos",
        descricao: "Desenvolvimento de pequenas aplicações integradoras.",
        icone: FaLaptopCode
    }
];

function Desafios() {

    return (

        <ModuloEmDesenvolvimento
            titulo="Desafios"
            subtitulo="Aprender através da prática"
            descricao="Consolida os teus conhecimentos através de exercícios, desafios interativos e miniprojetos."
            icone={FaBrain}
            temas={temas}
        />

    );
}

export default Desafios;