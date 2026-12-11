
import { useState } from "react";

import {
    Container,
    Row,
    Col,
    Alert,
    Button
} from "react-bootstrap";

import {
    FaDatabase,
    FaArrowLeft
} from "react-icons/fa";

import {
    Link,
    useNavigate
} from "react-router-dom";

import CartaoTema from "../components/CartaoTema";
import temasBasesDados from "../data/basesDados";

function BasesDados() {

    const navigate = useNavigate();

    const [temaSelecionado, setTemaSelecionado] =
        useState(null);

    return (

        <Container className="py-4">

            <div className="text-center mb-4">

                <FaDatabase size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Bases de Dados
                </h1>

                <p className="lead">
                    Modelação de dados e linguagem SQL
                </p>

                <p>
                    Aprende a modelar, criar, consultar
                    e manipular bases de dados relacionais.
                </p>

            </div>

            <h2 className="text-center mb-4">
                Temas de aprendizagem
            </h2>

            <Row className="g-4">

                {temasBasesDados.map(tema => (

                    <Col
                        key={tema.id}
                        xs={12}
                        md={6}
                        lg={4}
                    >

                        <CartaoTema
                            icone={tema.icone}
                            titulo={tema.titulo}
                            descricao={tema.descricao}
                            onAprender={() => {

                                if (
                                    tema.caminho &&
                                    tema.disponivel
                                ) {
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

                <Alert
                    variant="info"
                    className="mt-4"
                    dismissible
                    onClose={() => setTemaSelecionado(null)}
                >

                    <strong>
                        {temaSelecionado.titulo}
                    </strong>

                    <p className="mb-0 mt-2">
                        Este tema encontra-se em desenvolvimento
                        e será disponibilizado numa próxima
                        atualização do CodeLab.
                    </p>

                </Alert>

            )}

            <Button
                as={Link}
                to="/"
                variant="outline-success"
                className="mt-4"
            >
                <FaArrowLeft className="me-2" />
                Voltar ao início
            </Button>

        </Container>

    );
}

export default BasesDados;
