import { useState } from "react";
import { Container, Row, Col, Alert } from "react-bootstrap";
import { FaCubes } from "react-icons/fa";

import CartaoTema from "../components/CartaoTema";
import temasPOO from "../data/poo";
import { useNavigate } from "react-router-dom";

function POO() {

    const [temaSelecionado, setTemaSelecionado] = useState(null);
    const navigate = useNavigate();

    return (
        <Container className="py-4 text-center">

            <FaCubes size={60} color="#247650" />

            <h1 className="titulo-principal mt-3">
                Programação Orientada a Objetos
            </h1>

            <p className="lead">
                Classes, objetos e reutilização de código
            </p>

            <p>
                Aprende a desenvolver aplicações utilizando
                classes, objetos, encapsulamento, herança
                e polimorfismo, aplicando estes conhecimentos
                ao desenvolvimento da tua PAP.
            </p>

            <hr className="my-4" />

            <h2 className="titulo-principal mb-4">
                Temas de aprendizagem
            </h2>

            <Row className="g-4">

                {temasPOO.map((tema) => (
                    <Col key={tema.id} xs={12} md={6} lg={4}>

                        <CartaoTema
                            icone={tema.icone}
                            titulo={tema.titulo}
                            descricao={tema.descricao}
                            onAprender={() => {
                                if (tema.caminho && tema.disponivel) {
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

export default POO;