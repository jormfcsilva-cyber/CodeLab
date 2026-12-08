
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
    FaLaptopCode,
    FaCode,
    FaCubes,
    FaDatabase,
    FaPlug,
    FaBrain,
    FaFlask,
    FaChartBar
} from "react-icons/fa";

import CartaoAprendizagem from "../components/CartaoAprendizagem";

// Áreas de aprendizagem do CodeLab
const areas = [
    {
        id: 1,
        titulo: "Programação",
        descricao:
            "Aprende algoritmos, variáveis, estruturas de controlo, ciclos e funções.",
        icone: FaCode,
        caminho: "/programacao"
    },
    {
        id: 2,
        titulo: "Programação Orientada a Objetos",
        descricao:
            "Explora classes, objetos, encapsulamento, herança e polimorfismo.",
        icone: FaCubes,
        caminho: "/poo"
    },
    {
        id: 3,
        titulo: "Bases de dados",
        descricao:
            "Aprende modelação de dados, diagramas ER e linguagem SQL.",
        icone: FaDatabase,
        caminho: "/bases-dados"
    },
    {
        id: 4,
        titulo: "Ligação a bases de dados",
        descricao:
            "Desenvolve aplicações com operações CRUD, REST APIs e bases de dados.",
        icone: FaPlug,
        caminho: "/ligacao-bd"
    },
    {
        id: 5,
        titulo: "Desafios",
        descricao:
            "Testa os teus conhecimentos através de exercícios e desafios interativos.",
        icone: FaBrain,
        caminho: "/desafios"
    },
    {
        id: 6,
        titulo: "Laboratório PAP",
        descricao:
            "Planeia, desenvolve, testa e documenta o teu projeto de software.",
        icone: FaFlask,
        caminho: "/laboratorio-pap"
    }
];

function Inicio() {
    return (
        <>
            {/* Apresentação do CodeLab */}

            <Container className="py-4 text-center">

                <FaLaptopCode size={80} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    CodeLab
                </h1>

                <h2 className="subtitulo">
                    Da Programação à PAP
                </h2>

                <p className="lead mt-4">
                    Aprender. Programar. Criar.
                </p>

                <p>
                    Plataforma educativa de apoio à aprendizagem
                    da programação e ao desenvolvimento da PAP.
                </p>

                <Button
                    as={Link}
                    to="/programacao"
                    variant="success"
                    size="lg"
                >
                    Começar a aprender
                </Button>

            </Container>

            {/* Áreas de aprendizagem */}

            <Container className="pb-5">

                <hr />

                <h2 className="titulo-seccao text-center mt-4">
                    Áreas de aprendizagem
                </h2>

                <p className="text-center mb-4">
                    Escolhe uma área e começa a desenvolver
                    os teus conhecimentos.
                </p>

                <Row className="g-3">

                    {areas.map((area) => (
                        <Col key={area.id} xs={12} md={6} lg={4}>

                            <CartaoAprendizagem
                                titulo={area.titulo}
                                descricao={area.descricao}
                                icone={area.icone}
                                caminho={area.caminho}
                            />

                        </Col>
                    ))}

                </Row>

                {/* Área de progresso */}

                <div className="painel-progresso text-center mt-3">

                    <FaChartBar size={45} color="#247650" />

                    <h2 className="titulo-seccao mt-3">
                        O meu progresso
                    </h2>

                    <p>
                        Acompanha a tua evolução e as aprendizagens
                        realizadas.
                    </p>

                    <Button
                        as={Link}
                        to="/progresso"
                        variant="outline-success"
                    >
                        Consultar progresso
                    </Button>

                </div>

            </Container>

            {/* Rodapé */}

            <footer className="rodape-codelab">

                <p className="mb-1">
                    CodeLab © 2026 — Da Programação à PAP
                </p>

                <p className="mb-0">
                    Aprender. Programar. Criar.
                </p>

            </footer>
        </>
    );
}

export default Inicio;
