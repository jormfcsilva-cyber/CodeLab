import {
  FaFlask,
  FaLightbulb,
  FaCalendarAlt,
  FaSitemap,
  FaGithub,
  FaClipboardCheck,
  FaGraduationCap
} from "react-icons/fa";

import ModuloEmDesenvolvimento
  from "../components/ModuloEmDesenvolvimento";

const temas = [
  {
    id: 1,
    titulo: "Ideia e anteprojeto",
    descricao: "Definição da ideia, objetivos, tecnologias e viabilidade do projeto.",
    icone: FaLightbulb
  },
  {
    id: 2,
    titulo: "Planeamento e Gantt",
    descricao: "Organização das tarefas, calendarização e definição de etapas.",
    icone: FaCalendarAlt
  },
  {
    id: 3,
    titulo: "Análise e modelação",
    descricao: "Requisitos, diagramas UML, modelação de dados e prototipagem.",
    icone: FaSitemap
  },
  {
    id: 4,
    titulo: "Desenvolvimento e GitHub",
    descricao: "Implementação, organização do código e controlo de versões.",
    icone: FaGithub
  },
  {
    id: 5,
    titulo: "Testes e validação",
    descricao: "Testes funcionais, tratamento de erros e documentação dos resultados.",
    icone: FaClipboardCheck
  },
  {
    id: 6,
    titulo: "Relatório e defesa",
    descricao: "Elaboração do relatório, apresentação e defesa do projeto.",
    icone: FaGraduationCap
  }
];

function LaboratorioPAP() {

  return (

    <ModuloEmDesenvolvimento
      titulo="Laboratório PAP"
      subtitulo="Da ideia à apresentação e defesa do projeto"
      descricao="Encontra recursos e orientações para planear, desenvolver, testar e documentar a tua Prova de Aptidão Profissional."
      icone={FaFlask}
      temas={temas}
    />

  );
}

export default LaboratorioPAP;