
import { useState } from "react";

import {
    Container,
    Card,
    Table,
    Form,
    Row,
    Col,
    Button,
    Alert
} from "react-bootstrap";

import { FaHashtag } from "react-icons/fa";
import { Link } from "react-router-dom";

import Questionario from "../../components/Questionario";
import questionarioVariaveis from "../../data/questionarioVariaveis";

function Variaveis() {

    const [valor, setValor] = useState("");
    const [tipo, setTipo] = useState("int");
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");

    function converter() {

        setErro("");
        setResultado(null);

        try {

            let convertido;
            const texto = valor.trim();

            switch (tipo) {

                case "int":

                    if (!/^[+-]?\d+$/.test(texto)) {
                        throw new Error(
                            "O valor não representa um número inteiro."
                        );
                    }

                    convertido = BigInt(texto).toString();

                    break;

                case "float":

                    if (
                        !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(texto) ||
                        !Number.isFinite(Number(texto))
                    ) {
                        throw new Error(
                            "Introduz um número real válido."
                        );
                    }

                    convertido = Number(texto);

                    if (Number.isInteger(convertido)) {
                        convertido = convertido.toFixed(1);
                    }

                    break;

                case "str":

                    convertido = JSON.stringify(valor);

                    break;

                case "bool":

                    convertido = valor.length > 0
                        ? "True"
                        : "False";

                    break;

                default:

                    throw new Error("Tipo de dados inválido.");
            }

            setResultado({
                valor: String(convertido),
                tipo
            });

        } catch (erro) {

            setErro(erro.message);
        }
    }

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaHashtag size={55} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Variáveis e tipos de dados
                </h1>

                <p className="lead">
                    Armazenamento e manipulação de informação.
                </p>

            </div>

            {/* Fundamentação teórica */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        Uma variável é um nome associado a um valor,
                        que pode ser utilizado e alterado durante
                        a execução de um programa.
                    </p>

                    <p>
                        O tipo de dados determina as características
                        do valor e as operações que podem ser
                        realizadas sobre ele.
                    </p>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Tipo</th>
                                <th>Descrição</th>
                                <th>Exemplo em Python</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>int</td>
                                <td>Número inteiro</td>
                                <td><code>idade = 17</code></td>
                            </tr>

                            <tr>
                                <td>float</td>
                                <td>Número real</td>
                                <td><code>media = 15.5</code></td>
                            </tr>

                            <tr>
                                <td>str</td>
                                <td>Cadeia de caracteres</td>
                                <td><code>nome = "Ana"</code></td>
                            </tr>

                            <tr>
                                <td>bool</td>
                                <td>Valor lógico</td>
                                <td><code>aprovado = True</code></td>
                            </tr>
                        </tbody>

                    </Table>

                    <h5>Regras para os nomes das variáveis</h5>

                    <ul>
                        <li>Não podem começar por um algarismo.</li>
                        <li>Não podem conter espaços.</li>
                        <li>Não podem ser palavras reservadas.</li>
                        <li>Devem possuir nomes significativos.</li>
                        <li>Python distingue maiúsculas de minúsculas.</li>
                    </ul>

                </Card.Body>

            </Card>

            {/* Exemplos de código */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>2. Compreender</h3>

                    <h5 className="mt-3">
                        Declaração e atribuição em Python
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            'nome = "Ana"',
                            "idade = 17",
                            "media = 15.5",
                            "aprovado = True",
                            "",
                            "print(nome)",
                            "print(idade)",
                            "print(type(media))"
                        ].join("\n")}
                    </pre>

                    <h5>Conversão de tipos</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            'numero = int("25")',
                            'media = float("15.5")',
                            "texto = str(100)",
                            'estado = bool("Python")',
                            "",
                            "print(numero)",
                            "print(media)",
                            "print(texto)",
                            "print(estado)"
                        ].join("\n")}
                    </pre>

                    <Alert variant="info">

                        Em Python, a função input() devolve
                        sempre uma string. Para efetuar cálculos,
                        poderá ser necessário converter o valor.

                    </Alert>

                </Card.Body>

            </Card>

            {/* Simulador interativo */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Introduz um valor e seleciona
                        o tipo de dados pretendido.
                    </p>

                    <Row className="g-3">

                        <Col md={6}>

                            <Form.Group controlId="valor">

                                <Form.Label>Valor</Form.Label>

                                <Form.Control
                                    type="text"
                                    value={valor}
                                    placeholder="Exemplo: 12.5"
                                    onChange={(e) => {
                                        setValor(e.target.value);
                                        setResultado(null);
                                        setErro("");
                                    }}
                                />

                            </Form.Group>

                        </Col>

                        <Col md={6}>

                            <Form.Group controlId="tipo">

                                <Form.Label>Tipo de dados</Form.Label>

                                <Form.Select
                                    value={tipo}
                                    onChange={(e) => {
                                        setTipo(e.target.value);
                                        setResultado(null);
                                        setErro("");
                                    }}
                                >
                                    <option value="int">
                                        int — Número inteiro
                                    </option>

                                    <option value="float">
                                        float — Número real
                                    </option>

                                    <option value="str">
                                        str — Texto
                                    </option>

                                    <option value="bool">
                                        bool — Valor lógico
                                    </option>

                                </Form.Select>

                            </Form.Group>

                        </Col>

                    </Row>

                    <Button
                        variant="success"
                        className="mt-3"
                        onClick={converter}
                    >
                        Converter valor
                    </Button>

                    {erro && (

                        <Alert variant="danger" className="mt-3">
                            {erro}
                        </Alert>

                    )}

                    {resultado !== null && (

                        <Alert variant="success" className="mt-3">

                            <strong>
                                Conversão efetuada com sucesso!
                            </strong>

                            <p className="mt-2 mb-1">
                                Valor: {resultado.valor}
                            </p>

                            <p className="mb-0">
                                Tipo de dados: {resultado.tipo}
                            </p>

                        </Alert>

                    )}

                </Card.Body>

            </Card>

            {/* Questionário reutilizável */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioVariaveis}
                tema="Variáveis e tipos de dados"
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

export default Variaveis;
