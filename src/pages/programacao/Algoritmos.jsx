import { useState } from "react";
import {
    Container,
    Card,
    Form,
    Row,
    Col,
    Button,
    Alert
} from "react-bootstrap";

import { FaProjectDiagram } from "react-icons/fa";
import { Link } from "react-router-dom";
import FluxogramaMedia from "../../components/FluxogramaMedia";
import Questionario from "../../components/Questionario";
import questionarioAlgoritmos from "../../data/questionarioAlgoritmos";

function Algoritmos() {

    const [nota1, setNota1] = useState("");
    const [nota2, setNota2] = useState("");
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");

    function calcularMedia() {

        const n1 = Number(nota1);
        const n2 = Number(nota2);

        if (
            nota1.trim() === "" ||
            nota2.trim() === "" ||
            !Number.isFinite(n1) ||
            !Number.isFinite(n2) ||
            n1 < 0 || n1 > 20 ||
            n2 < 0 || n2 > 20
        ) {
            setErro("Introduz classificações entre 0 e 20.");
            setResultado(null);
            return;
        }

        setErro("");
        setResultado((n1 + n2) / 2);
    }

    return (
        <Container className="py-4">

            <div className="text-center mb-4">

                <FaProjectDiagram size={60} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Algoritmos
                </h1>

                <p className="lead">
                    Da resolução de problemas à programação
                </p>

            </div>

            <Card className="mb-4 shadow-sm">
                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        Um algoritmo é uma sequência finita e
                        ordenada de instruções destinadas à
                        resolução de um problema.
                    </p>

                    <p>Um algoritmo deve apresentar:</p>

                    <ul>
                        <li>Instruções claras e precisas;</li>
                        <li>Uma sequência lógica;</li>
                        <li>Um número finito de passos;</li>
                        <li>Um resultado de acordo com o objetivo.</li>
                    </ul>

                </Card.Body>
            </Card>

            <Card className="mb-4 shadow-sm">
                <Card.Body>

                    <h3>2. Compreender</h3>

                    <p>
                        Exemplo: calcular a média aritmética
                        de duas classificações.
                    </p>

                    <h5>Fluxograma</h5>

                    <FluxogramaMedia />

                    <h5>Pseudocódigo</h5>

                    <pre className="bg-light p-3 rounded">
                        {`Início
                            Ler nota1
                            Ler nota2
                            media ← (nota1 + nota2) / 2
                            Escrever media
                        Fim`}
                    </pre>

                    <h5>Implementação em Python</h5>

                    <pre className="bg-light p-3 rounded">
                        {`nota1 = float(input("Nota 1: "))
                          nota2 = float(input("Nota 2: "))

                          media = (nota1 + nota2) / 2 

                        print("Média:", media)`}
                    </pre>

                </Card.Body>
            </Card>

            <Card className="mb-4 shadow-sm">
                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Introduz duas classificações e executa
                        o algoritmo.
                    </p>

                    <Row className="g-3">

                        <Col xs={12} md={6}>
                            <Form.Group>
                                <Form.Label>Classificação 1</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    max="20"
                                    value={nota1}
                                    onChange={(e) => {
                                        setNota1(e.target.value);
                                        setResultado(null);
                                        setErro("");
                                    }}
                                />
                            </Form.Group>
                        </Col>

                        <Col xs={12} md={6}>
                            <Form.Group>
                                <Form.Label>Classificação 2</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    max="20"
                                    value={nota2}
                                    onChange={(e) => {
                                        setNota2(e.target.value);
                                        setResultado(null);
                                        setErro("");
                                    }}
                                />
                            </Form.Group>
                        </Col>

                    </Row>

                    <Button
                        variant="success"
                        className="mt-3"
                        onClick={calcularMedia}
                    >
                        Executar algoritmo
                    </Button>

                    {erro && (
                        <Alert variant="danger" className="mt-3">
                            {erro}
                        </Alert>
                    )}

                    {resultado !== null && (
                        <Alert variant="success" className="mt-3">

                            Média calculada:{" "}

                            <strong>
                                {resultado.toLocaleString("pt-PT", {
                                    maximumFractionDigits: 2
                                })} valores
                            </strong>

                        </Alert>
                    )}

                </Card.Body>
            </Card>


            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioAlgoritmos}
                tema="Algoritmos"
            />
            <Button
                as={Link}
                to="/programacao"
                variant="outline-success"
            >
                Voltar à Programação
            </Button>

        </Container>
    );
}

export default Algoritmos;