import {
    FaPlug,
    FaNetworkWired,
    FaDatabase,
    FaListAlt,
    FaServer,
    FaShieldAlt,
    FaLaptopCode
} from "react-icons/fa";

import ModuloEmDesenvolvimento
    from "../components/ModuloEmDesenvolvimento";

const temas = [
    {
        id: 1,
        titulo: "Arquitetura cliente-servidor",
        descricao: "Frontend, backend e comunicação entre aplicações.",
        icone: FaNetworkWired
    },
    {
        id: 2,
        titulo: "Ligação a um SGBD",
        descricao: "Conexão a bases de dados MySQL e MariaDB.",
        icone: FaDatabase
    },
    {
        id: 3,
        titulo: "Operações CRUD",
        descricao: "Criar, consultar, atualizar e eliminar registos.",
        icone: FaListAlt
    },
    {
        id: 4,
        titulo: "API REST e JSON",
        descricao: "Pedidos HTTP e comunicação entre frontend e backend.",
        icone: FaServer
    },
    {
        id: 5,
        titulo: "Segurança e tratamento de erros",
        descricao: "Validação, consultas parametrizadas e gestão de exceções.",
        icone: FaShieldAlt
    },
    {
        id: 6,
        titulo: "Aplicação Full Stack",
        descricao: "Integração do CodeLab Shop com uma base de dados.",
        icone: FaLaptopCode
    }
];

function LigacaoBD() {

    return (

        <ModuloEmDesenvolvimento
            titulo="Ligação a Bases de Dados"
            subtitulo="Desenvolvimento de aplicações com persistência de dados"
            descricao="Aprende a integrar aplicações, servidores, APIs REST e bases de dados."
            icone={FaPlug}
            temas={temas}
        />

    );
}

export default LigacaoBD;