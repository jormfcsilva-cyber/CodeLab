import {
  Container,
  Card,
  Row,
  Col,
  Button,
  Alert,
  ProgressBar
} from "react-bootstrap";

import {
  FaFlask,
  FaArrowLeft,
  FaTools
} from "react-icons/fa";

import { Link } from "react-router-dom";

import temasLaboratorioPAP from
  "../data/laboratorioPAP";


function LaboratorioPAP() {

  const disponiveis = temasLaboratorioPAP.filter(
    tema => tema.disponivel
  ).length;

  const total = temasLaboratorioPAP.length;

  const progresso = Math.round(
    disponiveis / total * 100
  );


  return (

    <Container className="py-4">

      {/* Cabeçalho */}

      <div className="text-center mb-4">

        <FaFlask
          size={60}
          color="#247650"
        />

        <h1 className="titulo-principal mt-3">
          Laboratório PAP
        </h1>

        <p className="lead">

          Da ideia à apresentação e defesa
          do projeto

        </p>

        <p>

          Encontra recursos e orientações
          para planear, desenvolver, testar
          e documentar a tua Prova de
          Aptidão Profissional.

        </p>

      </div>


      {/* Disponibilidade dos conteúdos */}

      <Card className="shadow-sm mb-4">

        <Card.Body>

          <div className="d-flex justify-content-between mb-2">

            <strong className="text-success">

              Conteúdos disponíveis

            </strong>

            <strong>

              {disponiveis}/{total} temas

            </strong>

          </div>

          <ProgressBar
            now={progresso}
            label={`${progresso}%`}
            variant="success"
            style={{ height: "22px" }}
          />

          <p className="text-muted small mt-2 mb-0">

            Este indicador representa os
            conteúdos disponibilizados pelo
            CodeLab, não o progresso individual
            do aluno.

          </p>

        </Card.Body>

      </Card>


      {disponiveis < total && (

        <Alert variant="success">

          <h5>

            <FaTools className="me-2" />

            Área em desenvolvimento

          </h5>

          Os conteúdos desta área serão
          disponibilizados progressivamente
          nas próximas atualizações do CodeLab.

        </Alert>

      )}


      {/* Temas */}

      <h2 className="text-center titulo-principal mb-4">

        Percurso de desenvolvimento da PAP

      </h2>

      <Row className="g-3">

        {temasLaboratorioPAP.map(tema => {

          const Icone = tema.icone;

          return (

            <Col
              key={tema.id}
              md={6}
              lg={4}
            >

              <Card className="h-100 shadow-sm text-center">

                <Card.Body className="d-flex flex-column">

                  <Icone
                    size={42}
                    color="#247650"
                    className="mx-auto mb-3"
                  />

                  <h5 className="titulo-principal">

                    {tema.titulo}

                  </h5>

                  <p className="flex-grow-1">

                    {tema.descricao}

                  </p>

                  {tema.disponivel ? (

                    <Button
                      as={Link}
                      to={tema.rota}
                      variant="outline-success"
                      className="w-100"
                    >

                      Explorar

                    </Button>

                  ) : (

                    <Button
                      variant="outline-secondary"
                      className="w-100"
                      disabled
                    >

                      Em breve

                    </Button>

                  )}

                </Card.Body>

              </Card>

            </Col>

          );
        })}

      </Row>


      {/* Informação complementar */}

      <Card className="shadow-sm mt-4 text-center">

        <Card.Body>

          <h5 className="text-success">

            Uma plataforma em permanente evolução

          </h5>

          <p className="mb-0">

            O CodeLab continuará a crescer,
            acompanhando as necessidades
            de aprendizagem e o desenvolvimento
            de novos projetos educativos.

          </p>

        </Card.Body>

      </Card>


      {/* Navegação */}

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

export default LaboratorioPAP;