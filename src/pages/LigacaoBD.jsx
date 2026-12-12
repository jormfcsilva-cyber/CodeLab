import { useState } from "react";
import {
    Container,
    Row,
    Col,
    Alert,
    Button
} from "react-bootstrap";

import {
    FaPlug,
    FaArrowLeft
} from "react-icons/fa";

import {
    Link,
    useNavigate
} from "react-router-dom";

import CartaoTema from "../components/CartaoTema";
import temasLigacaoBD from "../data/ligacaoBD";

function LigacaoBD() {

    const navigate = useNavigate();

    const [temaSelecionado, setTemaSelecionado] =
        useState(null);

    return (
        <Container className="py-4">

            <div className="text-center mb-4">

                <FaPlug
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Ligação a Bases de Dados
                </h1>

                <p className="lead">
                    Da interface gráfica à persistência dos dados
                </p>

                <p>
                    Aprende a desenvolver aplicações que comunicam
                    com bases de dados através de conectores,
                    operações CRUD e REST APIs.
                </p>

            </div>

            <h2 className="text-center mb-4">
                Temas de aprendizagem
            </h2>

            <Row className="g-4">

                {temasLigacaoBD.map((tema) => (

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

                                if (tema.disponivel) {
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

                    <Alert.Heading>
                        {temaSelecionado.titulo}
                    </Alert.Heading>

                    Este tema encontra-se em desenvolvimento
                    e será disponibilizado numa próxima
                    atualização do CodeLab.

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

export default LigacaoBD;