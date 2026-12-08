import { useState } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { FaCode } from "react-icons/fa";

import CartaoTema from "../components/CartaoTema";
import temasProgramacao from "../data/programacao";
import { useNavigate } from "react-router-dom";

function Programacao() {

    const [temaSelecionado, setTemaSelecionado] = useState(null);
    const navigate = useNavigate();

    return (
        <Container className="py-4 text-center">

            <FaCode size={60} color="#247650" />

            <h1 className="titulo-principal mt-3">
                Programação
            </h1>

            <p className="lead">
                Fundamentos de programação e algoritmos
            </p>

            <p>
                Aprende a desenvolver soluções através da programação,
                desde os conceitos fundamentais até à resolução
                de problemas práticos.
            </p>

            <hr className="my-4" />

            <h2 className="titulo-principal mb-4">
                Temas de aprendizagem
            </h2>

            <Row className="g-4">

                {temasProgramacao.map((tema) => (
                    <Col key={tema.id} xs={12} md={6} lg={4}>

                        <CartaoTema
                            icone={tema.icone}
                            titulo={tema.titulo}
                            descricao={tema.descricao}
                            onAprender={() => {
                                if (tema.caminho) {
                                    navigate(tema.caminho);
                                } else {
                                    setTemaSelecionado(tema);
                                }
                            }}
                        />

                    </Col>
                ))}

            </Row>

            {temaSelecionado && (
                <Alert variant="success" className="mt-4">
                    O tema "{temaSelecionado.titulo}" encontra-se
                    em desenvolvimento.
                </Alert>
            )}

        </Container>
    );
}

export default Programacao;