import {
    FaCubes,
    FaCog,
    FaLock,
    FaSitemap,
    FaRandom,
    FaLaptopCode
} from "react-icons/fa";

const temasPOO = [
    {
        id: 1,
        titulo: "Classes e objetos",
        descricao: "Classes, instâncias e criação de objetos.",
        icone: FaCubes,
        caminho: "/poo/classes-objetos",
        disponivel: true
    },
    {
        id: 2,
        titulo: "Atributos e métodos",
        descricao: "Estado e comportamento dos objetos.",
        icone: FaCog,
        caminho: "/poo/atributos-metodos",
        disponivel: true
    },
    {
        id: 3,
        titulo: "Encapsulamento",
        descricao: "Proteção e controlo de acesso aos dados.",
        icone: FaLock,
        caminho: "/poo/encapsulamento",
        disponivel: true
    },
    {
        id: 4,
        titulo: "Herança",
        descricao: "Especialização e reutilização de código.",
        icone: FaSitemap,
        caminho: "/poo/heranca",
        disponivel: true
    },
    {
        id: 5,
        titulo: "Polimorfismo",
        descricao: "Diferentes comportamentos através de uma interface comum.",
        icone: FaRandom,
        caminho: "/poo/polimorfismo",
        disponivel: true
    },
    {
        id: 6,
        titulo: "Aplicação prática da POO",
        descricao: "Aplicação dos conceitos da POO ao desenvolvimento da PAP.",
        icone: FaLaptopCode,
        caminho: "/poo/aplicacao-pratica",
        disponivel: true
    }
];

export default temasPOO;