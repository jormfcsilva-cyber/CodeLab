
// CodeLab Shop
// Dados de demonstração do modelo relacional

export const clientes = [
    {
        id_cliente: 1,
        nome: "Ana Silva",
        email: "ana@example.com",
        telefone: "910000001"
    },
    {
        id_cliente: 2,
        nome: "Miguel Santos",
        email: "miguel@example.com",
        telefone: "910000002"
    },
    {
        id_cliente: 3,
        nome: "Beatriz Costa",
        email: "beatriz@example.com",
        telefone: "910000003"
    }
];

export const produtos = [
    {
        id_produto: 1,
        designacao: "Teclado",
        preco: 29.90,
        stock: 15
    },
    {
        id_produto: 2,
        designacao: "Rato",
        preco: 19.90,
        stock: 25
    },
    {
        id_produto: 3,
        designacao: "Monitor",
        preco: 149.90,
        stock: 8
    },
    {
        id_produto: 4,
        designacao: "Webcam",
        preco: 39.90,
        stock: 12
    },
    {
        id_produto: 5,
        designacao: "Auscultadores",
        preco: 49.90,
        stock: 20
    }
];

export const encomendas = [
    {
        id_encomenda: 101,
        id_cliente: 1,
        data: "2026-12-01",
        estado: "Concluída"
    },
    {
        id_encomenda: 102,
        id_cliente: 2,
        data: "2026-12-03",
        estado: "Concluída"
    },
    {
        id_encomenda: 103,
        id_cliente: 1,
        data: "2026-12-05",
        estado: "Pendente"
    },
    {
        id_encomenda: 104,
        id_cliente: 3,
        data: "2026-12-08",
        estado: "Em processamento"
    }
];

export const linhasEncomenda = [
    {
        id_encomenda: 101,
        id_produto: 1,
        quantidade: 1,
        preco_unitario: 29.90
    },
    {
        id_encomenda: 101,
        id_produto: 2,
        quantidade: 2,
        preco_unitario: 19.90
    },
    {
        id_encomenda: 102,
        id_produto: 3,
        quantidade: 1,
        preco_unitario: 149.90
    },
    {
        id_encomenda: 103,
        id_produto: 2,
        quantidade: 1,
        preco_unitario: 19.90
    },
    {
        id_encomenda: 104,
        id_produto: 4,
        quantidade: 1,
        preco_unitario: 39.90
    },
    {
        id_encomenda: 104,
        id_produto: 5,
        quantidade: 2,
        preco_unitario: 49.90
    }
];
