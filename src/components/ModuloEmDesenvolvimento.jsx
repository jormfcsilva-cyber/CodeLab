import {
    Container,
    Row,
    Col,
    Card,
    Alert,
    Button
} from "react-bootstrap";

import {
    FaTools,
    FaArrowLeft
} from "react-icons/fa";

import { Link } from "react-router-dom";

function ModuloEmDesenvolvimento({
    titulo,
    subtitulo,
    descricao,
    icone: IconeModulo,
    temas
}) {

    return (

        <Container className="py-4">

            {/* Cabeçalho do módulo */}

            <div className="text-center mb-4">

                <IconeModulo
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    {titulo}
                </h1>

                <p className="lead">
                    {subtitulo}
                </p>

                <p>{descricao}</p>

            </div>

            {/* Informação sobre o desenvolvimento */}

            <Alert variant="success" className="mb-4">

                <h5>
                    <FaTools className="me-2" />
                    Área em desenvolvimento
                </h5>

                <p className="mb-0">
                    Os conteúdos desta área serão
                    disponibilizados progressivamente
                    nas próximas atualizações do CodeLab.
                </p>

            </Alert>

            {/* Áreas de aprendizagem */}

            <h3 className="titulo-principal text-center mb-4">
                Conteúdos previstos
            </h3>

            <Row className="g-3">

                {temas.map(tema => {

                    const Icone = tema.icone;

                    return (

                        <Col
                            key={tema.id}
                            xs={12}
                            md={6}
                            lg={4}
                        >

                            <Card className="shadow-sm h-100">

                                <Card.Body className="text-center d-flex flex-column">

                                    <Icone
                                        size={45}
                                        color="#247650"
                                        className="mx-auto mb-3"
                                    />

                                    <h5 className="titulo-principal">
                                        {tema.titulo}
                                    </h5>

                                    <p className="text-muted">
                                        {tema.descricao}
                                    </p>

                                    <Button
                                        variant="outline-secondary"
                                        className="mt-auto"
                                        disabled
                                    >
                                        Em breve
                                    </Button>

                                </Card.Body>

                            </Card>

                        </Col>

                    );

                })}

            </Row>

            {/* Informação complementar */}

            <Card className="shadow-sm mt-4">

                <Card.Body className="text-center">

                    <h5 className="text-success">
                        Uma plataforma em permanente evolução
                    </h5>

                    <p className="mb-0">
                        O CodeLab continuará a crescer,
                        acompanhando as necessidades de
                        aprendizagem e o desenvolvimento
                        de novos projetos educativos.
                    </p>

                </Card.Body>

            </Card>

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

export default ModuloEmDesenvolvimento;