import {
    Container,
    Card,
    Alert,
    Button
} from "react-bootstrap";

import { Link } from "react-router-dom";

import {
    FaCalendarAlt,
    FaArrowLeft
} from "react-icons/fa";

import SimuladorGantt
    from "../../components/SimuladorGantt";


import Questionario from "../../components/Questionario";
import questionarioPlaneamentoGantt from "../../data/questionarioPlaneamentoGantt";

function PlaneamentoGantt() {

    return (

        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaCalendarAlt
                    size={60}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Planeamento e Gantt
                </h1>

                <p className="lead">
                    Organizar tarefas, definir prazos
                    e acompanhar a evolução do projeto.
                </p>

            </div>


            {/* Introdução */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success">
                        1. Aprender
                    </h3>

                    <p>

                        O planeamento é uma etapa
                        fundamental no desenvolvimento
                        de qualquer projeto de software.

                        Permite identificar as tarefas,
                        organizar os recursos, estabelecer
                        prioridades e acompanhar os prazos.

                    </p>

                    <p>

                        O diagrama de Gantt representa
                        graficamente as tarefas de um
                        projeto ao longo do tempo,
                        facilitando a identificação de
                        atividades simultâneas e atrasos.

                    </p>

                    <Alert
                        variant="success"
                        className="mb-0"
                    >

                        Um bom planeamento não é um
                        documento estático. Deve ser
                        atualizado durante todo o
                        desenvolvimento da PAP.

                    </Alert>

                </Card.Body>

            </Card>


            {/* Exemplo */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success">
                        2. Compreender
                    </h3>

                    <p>
                        Um projeto de software pode
                        incluir as seguintes fases:
                    </p>

                    <ul>

                        <li>Definição da ideia e anteprojeto.</li>

                        <li>Planeamento.</li>

                        <li>Análise e modelação.</li>

                        <li>Implementação.</li>

                        <li>Testes e validação.</li>

                        <li>Documentação.</li>

                        <li>Apresentação e defesa.</li>

                    </ul>

                    <p className="mb-0">

                        Algumas tarefas podem decorrer
                        em simultâneo. Por exemplo,
                        a documentação deve acompanhar
                        o desenvolvimento da aplicação.

                    </p>

                </Card.Body>

            </Card>


            {/* Laboratório interativo */}

            <h3 className="text-success mb-3">
                3. Experimentar
            </h3>

            <SimuladorGantt />


            {/* Aplicação à PAP */}

            <Card className="shadow-sm mb-4">

                <Card.Body>

                    <h3 className="text-success">
                        Aplicação à PAP
                    </h3>

                    <p>

                        Utiliza o CodeLab Gantt Lab
                        para criar o planeamento do
                        teu projeto.

                    </p>

                    <ol>

                        <li>
                            Identifica as principais
                            fases do projeto.
                        </li>

                        <li>
                            Divide cada fase em tarefas.
                        </li>

                        <li>
                            Define datas realistas.
                        </li>

                        <li>
                            Atualiza regularmente a
                            percentagem de execução.
                        </li>

                        <li>
                            Analisa os atrasos e ajusta
                            o planeamento quando necessário.
                        </li>

                        <li>
                            Guarda e exporta o planeamento.
                        </li>

                    </ol>

                    <Alert
                        variant="warning"
                        className="mb-0"
                    >

                        Respeita a calendarização
                        oficial da PAP definida
                        pela escola.

                    </Alert>

                </Card.Body>

            </Card>


            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioPlaneamentoGantt}
                tema="Planeamento e Gantt"
            />

            {/* Navegação */}

            <Button
                as={Link}
                to="/laboratorio-pap"
                variant="outline-success"
                className="mt-3"
            >

                <FaArrowLeft className="me-2" />

                Voltar ao Laboratório PAP

            </Button>

        </Container>
    );
}

export default PlaneamentoGantt;