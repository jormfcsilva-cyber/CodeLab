export const anteprojetoInicial = {
    nomeProjeto: "",
    area: "",
    problema: "",
    publicoAlvo: "",
    objetivoGeral: "",
    objetivosEspecificos: "",
    funcionalidades: "",
    frontend: "",
    backend: "",
    baseDados: "",
    ferramentas: "",
    recursos: "",
    viabilidade: "",
    riscos: "",
    mvp: ""
};

export const secoesAnteprojeto = [
    {
        titulo: "Identificação do projeto",
        campos: [
            {
                chave: "nomeProjeto",
                titulo: "Nome do projeto",
                exemplo: "Ex.: CodeLab Shop",
                linhas: 1
            },
            {
                chave: "area",
                titulo: "Área de aplicação",
                exemplo: "Ex.: Comércio eletrónico",
                linhas: 1
            },
            {
                chave: "problema",
                titulo: "Problema a resolver",
                exemplo: "Que problema pretende resolver?",
                linhas: 3
            },
            {
                chave: "publicoAlvo",
                titulo: "Público-alvo",
                exemplo: "Quem irá utilizar a aplicação?",
                linhas: 2
            }
        ]
    },
    {
        titulo: "Objetivos e funcionalidades",
        campos: [
            {
                chave: "objetivoGeral",
                titulo: "Objetivo geral",
                exemplo: "Qual é a finalidade principal?",
                linhas: 3
            },
            {
                chave: "objetivosEspecificos",
                titulo: "Objetivos específicos",
                exemplo: "Identifica os objetivos concretos.",
                linhas: 4
            },
            {
                chave: "funcionalidades",
                titulo: "Funcionalidades previstas",
                exemplo: "Lista as principais funcionalidades.",
                linhas: 5
            }
        ]
    },
    {
        titulo: "Tecnologias e ferramentas",
        campos: [
            {
                chave: "frontend",
                titulo: "Frontend / Interface",
                exemplo: "Ex.: React, HTML, CSS, WinForms",
                linhas: 1
            },
            {
                chave: "backend",
                titulo: "Backend / Lógica da aplicação",
                exemplo: "Ex.: Python, PHP, Node.js, C#, Java",
                linhas: 1
            },
            {
                chave: "baseDados",
                titulo: "Sistema de gestão de base de dados",
                exemplo: "Ex.: MySQL, MariaDB, SQLite",
                linhas: 1
            },
            {
                chave: "ferramentas",
                titulo: "Ferramentas de desenvolvimento",
                exemplo: "Ex.: VS Code, GitHub, Workbench",
                linhas: 2
            }
        ]
    },
    {
        titulo: "Viabilidade e âmbito",
        campos: [
            {
                chave: "recursos",
                titulo: "Recursos necessários",
                exemplo: "Equipamentos, software e serviços.",
                linhas: 3
            },
            {
                chave: "viabilidade",
                titulo: "Análise de viabilidade",
                exemplo: "É possível concretizar o projeto?",
                linhas: 4
            },
            {
                chave: "riscos",
                titulo: "Riscos e dificuldades",
                exemplo: "Que dificuldades poderão surgir?",
                linhas: 3
            },
            {
                chave: "mvp",
                titulo: "MVP — Produto mínimo viável",
                exemplo: "Qual é a versão mínima funcional?",
                linhas: 4
            }
        ]
    }
];

export const exemploAnteprojeto = {
    nomeProjeto: "CodeLab Shop",

    area: "Comércio eletrónico",

    problema:
        "Pequenas lojas necessitam de uma aplicação para gerir produtos, clientes e encomendas.",

    publicoAlvo:
        "Pequenos comerciantes e respetivos clientes.",

    objetivoGeral:
        "Desenvolver uma aplicação web de gestão de uma loja online.",

    objetivosEspecificos:
        "Gerir produtos e clientes.\nControlar o stock.\nRegistar encomendas.\nConsultar vendas.",

    funcionalidades:
        "Autenticação de utilizadores.\nCatálogo de produtos.\nPesquisa de produtos.\nOperações CRUD.\nCarrinho de compras.\nGestão de encomendas.",

    frontend:
        "React JS e Bootstrap",

    backend:
        "Node.js e Express",

    baseDados:
        "MySQL",

    ferramentas:
        "Visual Studio Code, Git, GitHub, MySQL Workbench e Postman.",

    recursos:
        "Computador, ambiente de desenvolvimento e servidor de base de dados.",

    viabilidade:
        "O projeto utiliza tecnologias acessíveis e pode ser desenvolvido progressivamente durante o ano letivo.",

    riscos:
        "Dificuldades na integração entre frontend e backend, segurança e gestão do tempo.",

    mvp:
        "Catálogo funcional de produtos, operações CRUD, registo de clientes e criação de encomendas."
};