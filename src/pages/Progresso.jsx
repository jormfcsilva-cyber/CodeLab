import {
    FaChartBar,
    FaBookOpen,
    FaClipboardCheck,
    FaChartLine,
    FaTrophy,
    FaHistory,
    FaBullseye
} from "react-icons/fa";

import ModuloEmDesenvolvimento
    from "../components/ModuloEmDesenvolvimento";

const temas = [
    {
        id: 1,
        titulo: "Temas estudados",
        descricao: "Acompanhamento dos conteúdos explorados em cada módulo.",
        icone: FaBookOpen
    },
    {
        id: 2,
        titulo: "Questionários realizados",
        descricao: "Registo dos questionários de avaliação de conhecimentos.",
        icone: FaClipboardCheck
    },
    {
        id: 3,
        titulo: "Resultados obtidos",
        descricao: "Consulta dos resultados e evolução das aprendizagens.",
        icone: FaChartLine
    },
    {
        id: 4,
        titulo: "Desafios concluídos",
        descricao: "Acompanhamento dos exercícios e desafios realizados.",
        icone: FaTrophy
    },
    {
        id: 5,
        titulo: "Histórico de aprendizagem",
        descricao: "Consulta das atividades realizadas ao longo do tempo.",
        icone: FaHistory
    },
    {
        id: 6,
        titulo: "Objetivos de aprendizagem",
        descricao: "Definição de metas e identificação de conteúdos a consolidar.",
        icone: FaBullseye
    }
];

function Progresso() {

    return (

        <ModuloEmDesenvolvimento
            titulo="O meu progresso"
            subtitulo="Acompanha a tua evolução"
            descricao="Consulta as tuas aprendizagens, identifica os teus progressos e define novos objetivos."
            icone={FaChartBar}
            temas={temas}
        />

    );
}

export default Progresso;