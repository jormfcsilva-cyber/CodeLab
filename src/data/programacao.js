import {
    FaProjectDiagram,
    FaHashtag,
    FaCodeBranch,
    FaRedo,
    FaCode,
    FaListOl
} from "react-icons/fa";

const temasProgramacao = [
    {
        id: 1,
        titulo: "Algoritmos",
        descricao: "Lógica e resolução de problemas.",
        icone: FaProjectDiagram,
        caminho: "/programacao/algoritmos"
    },
    {
        id: 2,
        titulo: "Variáveis e tipos de dados",
        descricao: "Armazenamento e manipulação de informação.",
        icone: FaHashtag,
        caminho: "/programacao/variaveis"
    },
    {
        id: 3,
        titulo: "Estruturas de decisão",
        descricao: "Condições e tomada de decisões.",
        icone: FaCodeBranch,
        caminho: "/programacao/decisao"

    },
    {
        id: 4,
        titulo: "Estruturas de repetição",
        descricao: "Ciclos e iterações.",
        icone: FaRedo,
        caminho: "/programacao/repeticao"
    },
    {
        id: 5,
        titulo: "Funções",
        descricao: "Modularização e reutilização de código.",
        icone: FaCode,
        caminho: "/programacao/funcoes"
    },
    {
        id: 6,
        titulo: "Arrays e listas",
        descricao: "Organização e manipulação de coleções de dados.",
        icone: FaListOl,
        caminho: "/programacao/arrays-listas"
    }
];

export default temasProgramacao;