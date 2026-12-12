import {
    FaSearch,
    FaPlusCircle,
    FaEdit,
    FaTrash,
    FaLaptopCode,
    FaGlobe,
    FaServer,
    FaDatabase,
    FaFileCode,
    FaCheckCircle
} from "react-icons/fa";

export const produtosIniciais = [
    { id: 1, nome: "Teclado", preco: 24.90, stock: 15 },
    { id: 2, nome: "Rato", preco: 14.90, stock: 25 },
    { id: 3, nome: "Monitor", preco: 149.90, stock: 8 },
    { id: 4, nome: "SSD 1 TB", preco: 79.90, stock: 12 },
    { id: 5, nome: "Webcam", preco: 39.90, stock: 6 }
];

export const operacoesFullStack = [
    {
        metodo: "GET",
        titulo: "Consultar",
        descricao: "Consultar os produtos existentes.",
        endpoint: "/api/produtos",
        icone: FaSearch,
        cor: "primary"
    },
    {
        metodo: "POST",
        titulo: "Criar",
        descricao: "Registar um novo produto.",
        endpoint: "/api/produtos",
        icone: FaPlusCircle,
        cor: "success"
    },
    {
        metodo: "PUT",
        titulo: "Atualizar",
        descricao: "Atualizar os dados de um produto.",
        endpoint: "/api/produtos/:id",
        icone: FaEdit,
        cor: "warning"
    },
    {
        metodo: "DELETE",
        titulo: "Eliminar",
        descricao: "Eliminar um produto existente.",
        endpoint: "/api/produtos/:id",
        icone: FaTrash,
        cor: "danger"
    }
];

export const etapasFullStack = [
    {
        id: "frontend",
        titulo: "Frontend — React",
        descricao: "Recolha dos dados da interface gráfica.",
        icone: FaLaptopCode
    },
    {
        id: "pedido",
        titulo: "Pedido HTTP",
        descricao: "Envio do pedido para a REST API.",
        icone: FaGlobe
    },
    {
        id: "backend",
        titulo: "Backend",
        descricao: "Validação e aplicação das regras de negócio.",
        icone: FaServer
    },
    {
        id: "sql",
        titulo: "Base de dados",
        descricao: "Execução de instruções SQL parametrizadas.",
        icone: FaDatabase
    },
    {
        id: "resposta",
        titulo: "Resposta HTTP",
        descricao: "Código de estado e resposta JSON.",
        icone: FaFileCode
    },
    {
        id: "interface",
        titulo: "Atualização da interface",
        descricao: "Apresentação do resultado ao utilizador.",
        icone: FaCheckCircle
    }
];

export const codigosHTTP = {
    200: "OK",
    201: "Created",
    204: "No Content",
    400: "Bad Request",
    404: "Not Found",
    405: "Method Not Allowed",
    500: "Internal Server Error"
};

export const formularioInicial = {
    id: "1",
    nome: "Colunas Bluetooth",
    preco: "29.90",
    stock: "10"
};