export const fasesProjeto = [
    "Preparação",
    "Planeamento",
    "Análise e modelação",
    "Implementação",
    "Testes e validação",
    "Documentação",
    "Apresentação e defesa"
];

export const tarefaInicial = {
    nome: "",
    fase: "Preparação",
    inicio: "",
    fim: "",
    progresso: 0,
    observacoes: ""
};

export const planeamentoInicial = {
    nomeProjeto: "",
    tarefas: []
};

export const exemploPlaneamento = {

    nomeProjeto: "CodeLab Shop",

    tarefas: [
        {
            id: "exemplo-1",
            nome: "Definição da ideia e anteprojeto",
            fase: "Preparação",
            inicio: "2026-10-01",
            fim: "2026-10-30",
            progresso: 100,
            observacoes: "Definir objetivos e tecnologias."
        },
        {
            id: "exemplo-2",
            nome: "Elaboração do planeamento",
            fase: "Planeamento",
            inicio: "2026-11-02",
            fim: "2026-11-13",
            progresso: 100,
            observacoes: "Criar o diagrama de Gantt."
        },
        {
            id: "exemplo-3",
            nome: "Análise de requisitos",
            fase: "Análise e modelação",
            inicio: "2026-11-16",
            fim: "2026-12-04",
            progresso: 75,
            observacoes: "Identificar requisitos funcionais."
        },
        {
            id: "exemplo-4",
            nome: "Modelação da base de dados",
            fase: "Análise e modelação",
            inicio: "2026-11-23",
            fim: "2026-12-18",
            progresso: 50,
            observacoes: "Criar modelo ER e relacional."
        },
        {
            id: "exemplo-5",
            nome: "Desenvolvimento do backend",
            fase: "Implementação",
            inicio: "2026-12-01",
            fim: "2027-02-26",
            progresso: 25,
            observacoes: "Implementar API REST e CRUD."
        },
        {
            id: "exemplo-6",
            nome: "Desenvolvimento do frontend",
            fase: "Implementação",
            inicio: "2027-01-04",
            fim: "2027-03-19",
            progresso: 0,
            observacoes: "Desenvolver a interface React."
        },
        {
            id: "exemplo-7",
            nome: "Integração frontend e backend",
            fase: "Implementação",
            inicio: "2027-03-01",
            fim: "2027-03-31",
            progresso: 0,
            observacoes: "Testar a comunicação com a API."
        },
        {
            id: "exemplo-8",
            nome: "Testes funcionais e segurança",
            fase: "Testes e validação",
            inicio: "2027-04-01",
            fim: "2027-04-30",
            progresso: 0,
            observacoes: "Registar testes e corrigir erros."
        },
        {
            id: "exemplo-9",
            nome: "Elaboração do relatório",
            fase: "Documentação",
            inicio: "2027-01-04",
            fim: "2027-05-28",
            progresso: 0,
            observacoes: "Documentar o projeto progressivamente."
        },
        {
            id: "exemplo-10",
            nome: "Preparação da apresentação",
            fase: "Apresentação e defesa",
            inicio: "2027-06-01",
            fim: "2027-06-18",
            progresso: 0,
            observacoes: "Preparar slides e demonstração."
        }
    ]
};