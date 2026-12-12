
const exemplosRestAPI = [
    {
        id: 1,
        titulo: "GET — Consultar todos os produtos",
        metodo: "GET",
        endpoint: "/api/produtos",
        descricao: "Obter a lista de produtos existentes.",
        corpo: ""
    },
    {
        id: 2,
        titulo: "GET — Consultar um produto",
        metodo: "GET",
        endpoint: "/api/produtos/1",
        descricao: "Consultar o produto com o identificador 1.",
        corpo: ""
    },
    {
        id: 3,
        titulo: "POST — Inserir um produto",
        metodo: "POST",
        endpoint: "/api/produtos",
        descricao: "Criar um novo recurso.",
        corpo: JSON.stringify({
            nome: "Webcam",
            preco: 39.90,
            stock: 6
        }, null, 4)
    },
    {
        id: 4,
        titulo: "PUT — Atualizar um produto",
        metodo: "PUT",
        endpoint: "/api/produtos/1",
        descricao: "Atualizar os dados de um produto existente.",
        corpo: JSON.stringify({
            nome: "Teclado mecânico",
            preco: 49.90,
            stock: 20
        }, null, 4)
    },
    {
        id: 5,
        titulo: "DELETE — Eliminar um produto",
        metodo: "DELETE",
        endpoint: "/api/produtos/1",
        descricao: "Eliminar o produto com o identificador 1.",
        corpo: ""
    },
    {
        id: 6,
        titulo: "GET — Produto inexistente",
        metodo: "GET",
        endpoint: "/api/produtos/999",
        descricao: "Experimentar uma resposta 404 Not Found.",
        corpo: ""
    },
    {
        id: 7,
        titulo: "POST — Dados inválidos",
        metodo: "POST",
        endpoint: "/api/produtos",
        descricao: "Experimentar uma resposta 400 Bad Request.",
        corpo: JSON.stringify({
            nome: "",
            preco: -10,
            stock: -5
        }, null, 4)
    },
    {
        id: 8,
        titulo: "GET — Endpoint inexistente",
        metodo: "GET",
        endpoint: "/api/inexistente",
        descricao: "Consultar um recurso não disponibilizado pela API.",
        corpo: ""
    },
    {
        id: 9,
        titulo: "POST — JSON inválido",
        metodo: "POST",
        endpoint: "/api/produtos",
        descricao: "Experimentar um erro de sintaxe JSON.",
        corpo: '{ "nome": "Webcam", }'
    },
    {
        id: 10,
        titulo: "DELETE — Método não permitido",
        metodo: "DELETE",
        endpoint: "/api/produtos",
        descricao: "Experimentar uma resposta 405 Method Not Allowed.",
        corpo: ""
    }
];

export const codigosHTTP = {
    200: "OK",
    201: "Created",
    204: "No Content",
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    405: "Method Not Allowed",
    409: "Conflict",
    500: "Internal Server Error"
};

export const metodosHTTP = [
    "GET",
    "POST",
    "PUT",
    "DELETE"
];

export default exemplosRestAPI;
