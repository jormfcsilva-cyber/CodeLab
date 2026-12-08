
import { useState } from "react";

import {
    Container,
    Card,
    Table,
    Form,
    Row,
    Col,
    Button,
    Alert,
    ProgressBar
} from "react-bootstrap";

import {
    FaRedo,
    FaPlay,
    FaStepForward
} from "react-icons/fa";

import { Link } from "react-router-dom";

import FluxogramaRepeticao from "../../components/FluxogramaRepeticao";
import Questionario from "../../components/Questionario";
import questionarioRepeticao from "../../data/questionarioRepeticao";

function Repeticao() {

    const [numero, setNumero] = useState("7");
    const [passo, setPasso] = useState(0);
    const [erro, setErro] = useState("");

    // Validar o número introduzido

    function validarNumero() {

        const valor = Number(numero);

        if (
            numero.trim() === "" ||
            !Number.isInteger(valor) ||
            valor < -100 ||
            valor > 100
        ) {

            setErro(
                "Introduz um número inteiro entre -100 e 100."
            );

            return false;
        }

        setErro("");

        return true;
    }

    // Executar uma iteração

    function proximoPasso() {

        if (!validarNumero()) {
            return;
        }

        setPasso((anterior) =>
            Math.min(anterior + 1, 10)
        );
    }

    // Executar todas as iterações

    function executarTudo() {

        if (!validarNumero()) {
            return;
        }

        setPasso(10);
    }

    // Reiniciar o simulador

    function reiniciar() {

        setPasso(0);
        setErro("");
    }

    // Gerar os resultados apresentados

    const resultados = Array.from(
        { length: passo },
        (_, indice) => {

            const i = indice + 1;

            return {
                iteracao: i,
                resultado: Number(numero) * i
            };
        }
    );

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaRedo size={55} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Estruturas de repetição
                </h1>

                <p className="lead">
                    Ciclos e execução repetida de instruções.
                </p>

            </div>

            {/* Fundamentação teórica */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        As estruturas de repetição, também
                        designadas por ciclos, permitem executar
                        um conjunto de instruções várias vezes.
                    </p>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Estrutura</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>for</td>
                                <td>
                                    Percorre os elementos de uma sequência
                                    ou de outro objeto iterável.
                                </td>
                            </tr>

                            <tr>
                                <td>while</td>
                                <td>
                                    Repete instruções enquanto uma
                                    condição for verdadeira.
                                </td>
                            </tr>

                            <tr>
                                <td>break</td>
                                <td>
                                    Interrompe imediatamente o ciclo atual.
                                </td>
                            </tr>

                            <tr>
                                <td>continue</td>
                                <td>
                                    Passa para a próxima iteração,
                                    ignorando as instruções restantes
                                    da iteração atual.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h5>Conceitos fundamentais</h5>

                    <ul>

                        <li>
                            <strong>Iteração:</strong> uma execução
                            do bloco de instruções do ciclo.
                        </li>

                        <li>
                            <strong>Contador:</strong> variável utilizada
                            para controlar ou contar as iterações.
                        </li>

                        <li>
                            <strong>Acumulador:</strong> variável
                            que acumula valores ao longo do ciclo.
                        </li>

                        <li>
                            <strong>Condição de controlo:</strong>
                            expressão que determina a continuidade
                            de um ciclo condicional.
                        </li>

                    </ul>

                </Card.Body>

            </Card>

            {/* Exemplos de código */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>2. Compreender</h3>

                    <h5 className="mt-3">
                        Ciclo for
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "for i in range(1, 6):",
                            "    print(i)"
                        ].join("\n")}
                    </pre>

                    <p>
                        Apresenta os números de 1 a 5.
                    </p>

                    <h5>Ciclo while</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "i = 1",
                            "",
                            "while i <= 5:",
                            "    print(i)",
                            "    i += 1"
                        ].join("\n")}
                    </pre>

                    <h5>Utilização de um acumulador</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "soma = 0",
                            "",
                            "for i in range(1, 6):",
                            "    soma += i",
                            "",
                            "print(soma)  # 15"
                        ].join("\n")}
                    </pre>

                    <h5>Instrução break</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "for i in range(1, 11):",
                            "    if i == 5:",
                            "        break",
                            "    print(i)"
                        ].join("\n")}
                    </pre>

                    <p>
                        Apresenta os números de 1 a 4.
                    </p>

                    <h5>Instrução continue</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "for i in range(1, 6):",
                            "    if i == 3:",
                            "        continue",
                            "    print(i)"
                        ].join("\n")}
                    </pre>

                    <p>
                        Apresenta os números 1, 2, 4 e 5.
                    </p>

                    <Alert variant="warning">

                        <strong>Atenção aos ciclos infinitos!</strong>

                        <p className="mb-0 mt-2">
                            Num ciclo while, garante que existe
                            uma forma de tornar a condição falsa
                            ou de interromper a repetição.
                        </p>

                    </Alert>

                </Card.Body>

            </Card>

            {/* Simulador interativo */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Introduz um número e observa a geração
                        da respetiva tabuada, passo a passo.
                    </p>

                    <Form.Group controlId="numeroTabuada">

                        <Form.Label>
                            Número da tabuada
                        </Form.Label>

                        <Form.Control
                            type="number"
                            min="-100"
                            max="100"
                            step="1"
                            value={numero}
                            onChange={(e) => {
                                setNumero(e.target.value);
                                reiniciar();
                            }}
                        />

                    </Form.Group>

                    <h5 className="mt-4">
                        Implementação em Python
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            'numero = int(input("Número: "))',
                            "",
                            "for i in range(1, 11):",
                            '    print(numero, "x", i, "=", numero * i)'
                        ].join("\n")}
                    </pre>

                    <div className="d-flex flex-wrap gap-2 my-3">

                        <Button
                            variant="success"
                            onClick={proximoPasso}
                            disabled={passo === 10}
                        >
                            <FaStepForward className="me-2" />
                            Próximo passo
                        </Button>

                        <Button
                            variant="outline-success"
                            onClick={executarTudo}
                            disabled={passo === 10}
                        >
                            <FaPlay className="me-2" />
                            Executar tudo
                        </Button>

                        <Button
                            variant="outline-secondary"
                            onClick={reiniciar}
                        >
                            <FaRedo className="me-2" />
                            Reiniciar
                        </Button>

                    </div>

                    {erro && (
                        <Alert variant="danger">
                            {erro}
                        </Alert>
                    )}

                    <div className="d-flex justify-content-between mb-2">

                        <strong>Iterações executadas</strong>

                        <span>{passo} / 10</span>

                    </div>

                    <ProgressBar
                        variant="success"
                        now={passo * 10}
                        label={`${passo * 10}%`}
                        style={{ height: "22px" }}
                    />

                    {/* Estado das variáveis */}

                    <Row className="g-3 my-3">

                        <Col xs={6}>

                            <Card className="text-center bg-light">

                                <Card.Body>

                                    <p className="text-muted">
                                        Último valor de i
                                    </p>

                                    <h3 className="titulo-principal">
                                        {passo === 0 ? "—" : passo}
                                    </h3>

                                </Card.Body>

                            </Card>

                        </Col>

                        <Col xs={6}>

                            <Card className="text-center bg-light">

                                <Card.Body>

                                    <p className="text-muted">
                                        Último resultado
                                    </p>

                                    <h3 className="titulo-principal">
                                        {passo === 0
                                            ? "—"
                                            : Number(numero) * passo}
                                    </h3>

                                </Card.Body>

                            </Card>

                        </Col>

                    </Row>

                    {/* Fluxograma */}

                    <FluxogramaRepeticao passo={passo} />

                    {/* Tabela de execução */}

                    {resultados.length > 0 && (

                        <>

                            <h5>Tabela de execução</h5>

                            <Table striped bordered hover responsive>

                                <thead>
                                    <tr>
                                        <th>Iteração</th>
                                        <th>Contador (i)</th>
                                        <th>Operação</th>
                                        <th>Resultado</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {resultados.map((item) => (

                                        <tr key={item.iteracao}>

                                            <td>{item.iteracao}</td>

                                            <td>{item.iteracao}</td>

                                            <td>
                                                {numero} × {item.iteracao}
                                            </td>

                                            <td className="text-success fw-bold">
                                                {item.resultado}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </Table>

                        </>

                    )}

                    {passo === 10 && (

                        <Alert variant="success">

                            <strong>Ciclo concluído!</strong>

                            <p className="mb-0">
                                Foram executadas 10 iterações.
                            </p>

                        </Alert>

                    )}

                </Card.Body>

            </Card>

            {/* Questionário */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioRepeticao}
                tema="Estruturas de repetição"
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

export default Repeticao;
