import {
    FaNetworkWired,
    FaDatabase,
    FaTasks,
    FaGlobe,
    FaShieldAlt,
    FaShoppingCart
} from "react-icons/fa";

const temasLigacaoBD = [
    {
        id: 1,
        titulo: "Arquitetura das aplicações",
        descricao: "Frontend, backend, cliente-servidor e bases de dados.",
        icone: FaNetworkWired,
        caminho: "/ligacao-bd/arquitetura",
        disponivel: true
    },
    {
        id: 2,
        titulo: "Tecnologias de acesso a dados",
        descricao: "Drivers, conectores, ligações e execução de consultas.",
        icone: FaDatabase,
        caminho: "/ligacao-bd/tecnologias-acesso-dados",
        disponivel: true
    },
    {
        id: 3,
        titulo: "Operações CRUD",
        descricao: "Criação, consulta, atualização e eliminação de registos.",
        icone: FaTasks,
        caminho: "/ligacao-bd/crud",
        disponivel: true
    },
    {
        id: 4,
        titulo: "REST API e JSON",
        descricao: "HTTP, endpoints, métodos e códigos de estado.",
        icone: FaGlobe,
        caminho: "/ligacao-bd/rest-api",
        disponivel: true
    },
    {
        id: 5,
        titulo: "Segurança e tratamento de erros",
        descricao: "Validação, consultas parametrizadas e SQL Injection.",
        icone: FaShieldAlt,
        caminho: "/ligacao-bd/seguranca-erros",
        disponivel: true
    },
    {
        id: 6,
        titulo: "Aplicação prática Full Stack",
        descricao: "CodeLab Shop — React, Node.js, Express e MySQL.",
        icone: FaShoppingCart,
        caminho: "/ligacao-bd/full-stack",
        disponivel: true
    }
];

export default temasLigacaoBD;