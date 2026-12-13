export const CHAVE_MODELACAO = "codelab-modelacao-v1";

export const tiposRequisito = [
    "Funcional",
    "Não funcional"
];

export const prioridades = [
    "Alta",
    "Média",
    "Baixa"
];

export const estadosRequisito = [
    "Proposto",
    "Validado",
    "Implementado",
    "Testado"
];

export const tiposAtor = [
    "Utilizador",
    "Sistema externo"
];

export const tiposDiagrama = [
    "Casos de utilização",
    "Classes",
    "Sequência",
    "Atividades",
    "Entidade-Relacionamento"
];

export const tiposDados = [
    "INTEGER",
    "VARCHAR",
    "TEXT",
    "DECIMAL",
    "BOOLEAN",
    "DATE",
    "DATETIME",
    "FLOAT",
    "Outro"
];

export const cardinalidades = [
    "1:1",
    "1:N",
    "N:M"
];

export const modeloVazio = {
    projeto: "",
    descricao: "",
    requisitos: [],
    atores: [],
    casosUtilizacao: [],
    entidades: [],
    relacionamentos: [],
    diagramas: [],
    interfaces: [],
    observacoes: ""
};

export const exemploModelacao = {
    projeto: "CodeLab Shop",

    descricao:
        "Aplicação Full Stack para gestão de produtos, " +
        "clientes, vendas e stock de uma loja de informática.",

    requisitos: [
        {
            id: "RF01",
            tipo: "Funcional",
            descricao: "Consultar produtos disponíveis.",
            prioridade: "Alta",
            estado: "Validado"
        },
        {
            id: "RF02",
            tipo: "Funcional",
            descricao: "Registar novos produtos.",
            prioridade: "Alta",
            estado: "Validado"
        },
        {
            id: "RF03",
            tipo: "Funcional",
            descricao: "Registar vendas.",
            prioridade: "Alta",
            estado: "Validado"
        },
        {
            id: "RF04",
            tipo: "Funcional",
            descricao: "Atualizar automaticamente o stock.",
            prioridade: "Alta",
            estado: "Validado"
        },
        {
            id: "RF05",
            tipo: "Funcional",
            descricao: "Consultar o histórico de vendas.",
            prioridade: "Média",
            estado: "Proposto"
        },
        {
            id: "RNF01",
            tipo: "Não funcional",
            descricao: "Proteger as credenciais dos utilizadores.",
            prioridade: "Alta",
            estado: "Validado"
        },
        {
            id: "RNF02",
            tipo: "Não funcional",
            descricao: "Disponibilizar uma interface responsiva.",
            prioridade: "Média",
            estado: "Validado"
        },
        {
            id: "RNF03",
            tipo: "Não funcional",
            descricao:
                "Apresentar a lista de produtos em menos " +
                "de dois segundos, nas condições de teste definidas.",
            prioridade: "Média",
            estado: "Proposto"
        }
    ],

    atores: [
        {
            id: "AT01",
            nome: "Cliente",
            tipo: "Utilizador",
            descricao: "Consulta os produtos disponíveis."
        },
        {
            id: "AT02",
            nome: "Funcionário",
            tipo: "Utilizador",
            descricao: "Regista vendas e gere o stock."
        },
        {
            id: "AT03",
            nome: "Administrador",
            tipo: "Utilizador",
            descricao: "Gere produtos e utilizadores."
        }
    ],

    casosUtilizacao: [
        {
            id: "CU01",
            nome: "Consultar produtos",
            atores: ["AT01", "AT02", "AT03"],
            requisitos: ["RF01"],
            preCondicao: "Aplicação disponível.",
            fluxo:
                "Aceder à lista de produtos e consultar " +
                "os produtos disponíveis.",
            alternativa:
                "Apresentar uma mensagem se não existirem produtos.",
            posCondicao: "Lista de produtos apresentada."
        },
        {
            id: "CU02",
            nome: "Registar venda",
            atores: ["AT02"],
            requisitos: ["RF03", "RF04"],
            preCondicao:
                "Funcionário autenticado e stock disponível.",
            fluxo:
                "Selecionar cliente, produtos e quantidades. " +
                "Confirmar a venda.",
            alternativa:
                "Informar o funcionário quando o stock é insuficiente.",
            posCondicao:
                "Venda registada e stock atualizado."
        },
        {
            id: "CU03",
            nome: "Gerir produtos",
            atores: ["AT03"],
            requisitos: ["RF02"],
            preCondicao: "Administrador autenticado.",
            fluxo:
                "Preencher os dados do produto, validar e guardar.",
            alternativa:
                "Apresentar os erros de validação.",
            posCondicao: "Novo produto registado."
        }
    ],

    entidades: [
        {
            id: "EN01",
            nome: "Clientes",
            descricao: "Clientes registados na aplicação.",
            atributos: [
                {
                    nome: "id",
                    tipo: "INTEGER",
                    chave: "PK",
                    obrigatorio: true
                },
                {
                    nome: "nome",
                    tipo: "VARCHAR(100)",
                    chave: "",
                    obrigatorio: true
                },
                {
                    nome: "email",
                    tipo: "VARCHAR(150)",
                    chave: "",
                    obrigatorio: true
                }
            ]
        },
        {
            id: "EN02",
            nome: "Produtos",
            descricao: "Produtos disponíveis para venda.",
            atributos: [
                {
                    nome: "id",
                    tipo: "INTEGER",
                    chave: "PK",
                    obrigatorio: true
                },
                {
                    nome: "nome",
                    tipo: "VARCHAR(100)",
                    chave: "",
                    obrigatorio: true
                },
                {
                    nome: "preco",
                    tipo: "DECIMAL(10,2)",
                    chave: "",
                    obrigatorio: true
                },
                {
                    nome: "stock",
                    tipo: "INTEGER",
                    chave: "",
                    obrigatorio: true
                }
            ]
        },
        {
            id: "EN03",
            nome: "Vendas",
            descricao: "Registo das vendas efetuadas.",
            atributos: [
                {
                    nome: "id",
                    tipo: "INTEGER",
                    chave: "PK",
                    obrigatorio: true
                },
                {
                    nome: "cliente_id",
                    tipo: "INTEGER",
                    chave: "FK",
                    obrigatorio: true
                },
                {
                    nome: "data",
                    tipo: "DATETIME",
                    chave: "",
                    obrigatorio: true
                }
            ]
        },
        {
            id: "EN04",
            nome: "DetalhesVenda",
            descricao: "Produtos associados a cada venda.",
            atributos: [
                {
                    nome: "id",
                    tipo: "INTEGER",
                    chave: "PK",
                    obrigatorio: true
                },
                {
                    nome: "venda_id",
                    tipo: "INTEGER",
                    chave: "FK",
                    obrigatorio: true
                },
                {
                    nome: "produto_id",
                    tipo: "INTEGER",
                    chave: "FK",
                    obrigatorio: true
                },
                {
                    nome: "quantidade",
                    tipo: "INTEGER",
                    chave: "",
                    obrigatorio: true
                },
                {
                    nome: "preco_unitario",
                    tipo: "DECIMAL(10,2)",
                    chave: "",
                    obrigatorio: true
                }
            ]
        }
    ],

    relacionamentos: [
        {
            id: "REL01",
            origem: "EN01",
            destino: "EN03",
            cardinalidade: "1:N",
            descricao: "Um cliente pode efetuar várias vendas."
        },
        {
            id: "REL02",
            origem: "EN03",
            destino: "EN04",
            cardinalidade: "1:N",
            descricao: "Uma venda contém vários detalhes."
        },
        {
            id: "REL03",
            origem: "EN02",
            destino: "EN04",
            cardinalidade: "1:N",
            descricao: "Um produto pode integrar várias vendas."
        }
    ],

    diagramas: [],

    interfaces: [
        {
            id: "UI01",
            nome: "Autenticação",
            descricao: "Entrada na aplicação.",
            componentes: "Email, palavra-passe e botão Entrar."
        },
        {
            id: "UI02",
            nome: "Gestão de produtos",
            descricao: "Consultar e gerir produtos.",
            componentes:
                "Tabela, pesquisa, formulário e botões CRUD."
        },
        {
            id: "UI03",
            nome: "Registo de vendas",
            descricao: "Selecionar produtos e concluir uma venda.",
            componentes:
                "Cliente, produtos, quantidades, total e confirmação."
        },
        {
            id: "UI04",
            nome: "Dashboard",
            descricao: "Apresentar indicadores de gestão.",
            componentes:
                "Cartões de indicadores, gráficos e alertas de stock."
        }
    ],

    observacoes:
        "Validar os requisitos e os modelos antes " +
        "de iniciar a implementação."
};