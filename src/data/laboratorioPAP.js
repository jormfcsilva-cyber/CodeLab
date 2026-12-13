import {
    FaLightbulb,
    FaCalendarAlt,
    FaSitemap,
    FaGithub,
    FaClipboardCheck,
    FaGraduationCap
} from "react-icons/fa";

const temasLaboratorioPAP = [
    {
        id: 1,
        titulo: "Ideia e anteprojeto",
        descricao:
            "Definição da ideia, objetivos, tecnologias e viabilidade do projeto.",
        icone: FaLightbulb,
        rota: "/laboratorio-pap/ideia-anteprojeto",
        disponivel: true
    },
    {
        id: 2,
        titulo: "Planeamento e Gantt",
        descricao:
            "Organização das tarefas, calendarização e definição de etapas.",
        icone: FaCalendarAlt,
        rota: "/laboratorio-pap/planeamento-gantt",
        disponivel: true
    },
    {
        id: 3,
        titulo: "Análise e modelação",
        descricao:
            "Requisitos, diagramas UML, modelação de dados e prototipagem.",
        icone: FaSitemap,
        rota: "/laboratorio-pap/analise-modelacao",
        disponivel: true
    },
    {
        id: 4,
        titulo: "Desenvolvimento e GitHub",
        descricao:
            "Implementação, organização do código e controlo de versões.",
        icone: FaGithub,
        rota: "/laboratorio-pap/desenvolvimento-github",
        disponivel: true
    },
    {
        id: 5,
        titulo: "Testes e validação",
        descricao:
            "Testes funcionais, tratamento de erros e documentação dos resultados.",
        icone: FaClipboardCheck,
        rota: "/laboratorio-pap/testes-validacao",
        disponivel: false
    },
    {
        id: 6,
        titulo: "Relatório e defesa",
        descricao:
            "Elaboração do relatório, apresentação e defesa do projeto.",
        icone: FaGraduationCap,
        rota: "/laboratorio-pap/relatorio-defesa",
        disponivel: false
    }
];

export default temasLaboratorioPAP;