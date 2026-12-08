
import { useState } from "react";

import {
    Container,
    Card,
    Table,
    Form,
    Button,
    Alert
} from "react-bootstrap";

import { FaCodeBranch } from "react-icons/fa";
import { Link } from "react-router-dom";

import FluxogramaDecisao from "../../components/FluxogramaDecisao";
import Questionario from "../../components/Questionario";
import questionarioDecisao from "../../data/questionarioDecisao";

function Decisao() {

    const [nota, setNota] = useState("");
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");

    function executarAlgoritmo() {

        setErro("");
        setResultado(null);

        const classificacao = Number(nota);

        if (
            nota.trim() === "" ||
            !Number.isFinite(classificacao) ||
            classificacao < 0 ||
            classificacao > 20
        ) {
            setErro(
                "Introduz uma classificação válida entre 0 e 20 valores."
            );

            return;
        }

        const aprovado = classificacao >= 10;

        setResultado({
            nota: classificacao,
            aprovado: aprovado
        });
    }

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaCodeBranch
                    size={55}
                    color="#247650"
                />

                <h1 className="titulo-principal mt-3">
                    Estruturas de decisão
                </h1>

                <p className="lead">
                    Condições e tomada de decisões.
                </p>

            </div>

            {/* Fundamentação teórica */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        As estruturas de decisão permitem
                        selecionar diferentes instruções
                        em função do resultado de uma condição.
                    </p>

                    <p>
                        Uma condição é uma expressão que pode
                        ser avaliada como verdadeira (True)
                        ou falsa (False).
                    </p>

                    <h5 className="mt-4">
                        Operadores relacionais
                    </h5>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Operador</th>
                                <th>Significado</th>
                                <th>Exemplo</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>==</td>
                                <td>Igual a</td>
                                <td>10 == 10</td>
                            </tr>

                            <tr>
                                <td>!=</td>
                                <td>Diferente de</td>
                                <td>10 != 5</td>
                            </tr>

                            <tr>
                                <td>{">"}</td>
                                <td>Maior que</td>
                                <td>{"15 > 10"}</td>
                            </tr>

                            <tr>
                                <td>{"<"}</td>
                                <td>Menor que</td>
                                <td>{"5 < 10"}</td>
                            </tr>

                            <tr>
                                <td>{">="}</td>
                                <td>Maior ou igual a</td>
                                <td>{"10 >= 10"}</td>
                            </tr>

                            <tr>
                                <td>{"<="}</td>
                                <td>Menor ou igual a</td>
                                <td>{"5 <= 10"}</td>
                            </tr>
                        </tbody>

                    </Table>

                    <h5>Operadores lógicos</h5>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Operador</th>
                                <th>Significado</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>and</td>
                                <td>
                                    Ambas as condições devem ser verdadeiras.
                                </td>
                            </tr>

                            <tr>
                                <td>or</td>
                                <td>
                                    Pelo menos uma condição deve ser verdadeira.
                                </td>
                            </tr>

                            <tr>
                                <td>not</td>
                                <td>
                                    Inverte o valor lógico da expressão.
                                </td>
                            </tr>
                        </tbody>

                    </Table>

                </Card.Body>

            </Card>

            {/* Exemplos de código */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>2. Compreender</h3>

                    <h5 className="mt-3">
                        Decisão simples — if
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "nota = 14",
                            "",
                            "if nota >= 10:",
                            '    print("Aprovado")'
                        ].join("\n")}
                    </pre>

                    <h5>Decisão composta — if...else</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "nota = 14",
                            "",
                            "if nota >= 10:",
                            '    print("Aprovado")',
                            "else:",
                            '    print("Não aprovado")'
                        ].join("\n")}
                    </pre>

                    <h5>
                        Decisão múltipla — if...elif...else
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "nota = 16",
                            "",
                            "if nota >= 18:",
                            '    print("Excelente")',
                            "elif nota >= 14:",
                            '    print("Bom")',
                            "elif nota >= 10:",
                            '    print("Suficiente")',
                            "else:",
                            '    print("Insuficiente")'
                        ].join("\n")}
                    </pre>

                    <h5>Combinação de condições</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "nota = 14",
                            "",
                            "if nota >= 0 and nota <= 20:",
                            '    print("Classificação válida")',
                            "else:",
                            '    print("Classificação inválida")'
                        ].join("\n")}
                    </pre>

                    <Alert variant="info">

                        Em Python, a indentação é obrigatória
                        para identificar as instruções
                        pertencentes a cada bloco de decisão.

                    </Alert>

                </Card.Body>

            </Card>

            {/* Simulador interativo */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Introduz uma classificação entre
                        0 e 20 valores e observa o percurso
                        executado no fluxograma.
                    </p>

                    <Form.Group controlId="notaDecisao">

                        <Form.Label>
                            Classificação do aluno
                        </Form.Label>

                        <Form.Control
                            type="number"
                            min="0"
                            max="20"
                            step="any"
                            value={nota}
                            placeholder="Exemplo: 14"
                            onChange={(e) => {
                                setNota(e.target.value);
                                setResultado(null);
                                setErro("");
                            }}
                        />

                    </Form.Group>

                    <Button
                        variant="success"
                        className="mt-3"
                        onClick={executarAlgoritmo}
                    >
                        Executar algoritmo
                    </Button>

                    {erro && (

                        <Alert
                            variant="danger"
                            className="mt-3"
                        >
                            {erro}
                        </Alert>

                    )}

                    <FluxogramaDecisao
                        aprovado={
                            resultado === null
                                ? null
                                : resultado.aprovado
                        }
                    />

                    {resultado !== null && (

                        <Alert
                            variant={
                                resultado.aprovado
                                    ? "success"
                                    : "danger"
                            }
                        >

                            <p className="mb-2">
                                Classificação: {resultado.nota} valores
                            </p>

                            <p className="mb-2">
                                Condição: {resultado.nota} {" >= 10"}
                            </p>

                            <p className="mb-2">
                                Valor lógico:{" "}
                                <strong>
                                    {resultado.aprovado
                                        ? "True"
                                        : "False"}
                                </strong>
                            </p>

                            <strong>
                                Resultado:{" "}
                                {resultado.aprovado
                                    ? "Aprovado"
                                    : "Não aprovado"}
                            </strong>

                        </Alert>

                    )}

                </Card.Body>

            </Card>

            {/* Questionário */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioDecisao}
                tema="Estruturas de decisão"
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

export default Decisao;
