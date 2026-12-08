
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

import { FaCalculator } from "react-icons/fa";
import { Link } from "react-router-dom";

import DiagramaFuncao from "../../components/DiagramaFuncao";
import Questionario from "../../components/Questionario";
import questionarioFuncoes from "../../data/questionarioFuncoes";

import {
    somar,
    subtrair,
    multiplicar,
    dividir
} from "../../utils/calculadora";

function Funcoes() {

    const [numero1, setNumero1] = useState("12");
    const [numero2, setNumero2] = useState("4");
    const [operacao, setOperacao] = useState("somar");
    const [resultado, setResultado] = useState(null);
    const [erro, setErro] = useState("");

    // Funções disponíveis

    const operacoes = {
        somar: somar,
        subtrair: subtrair,
        multiplicar: multiplicar,
        dividir: dividir
    };

    const simbolos = {
        somar: "+",
        subtrair: "-",
        multiplicar: "*",
        dividir: "/"
    };

    // Limpar os resultados anteriores

    function limparResultado() {
        setResultado(null);
        setErro("");
    }

    // Executar a função selecionada

    function executarFuncao() {

        limparResultado();

        const a = Number(numero1);
        const b = Number(numero2);

        if (
            numero1.trim() === "" ||
            numero2.trim() === "" ||
            !Number.isFinite(a) ||
            !Number.isFinite(b)
        ) {
            setErro("Introduz dois números válidos.");
            return;
        }

        try {

            const valor = operacoes[operacao](a, b);

            if (!Number.isFinite(valor)) {
                throw new Error(
                    "O resultado excede o intervalo numérico permitido."
                );
            }

            setResultado({
                nome: operacao,
                a: a,
                b: b,
                valor: valor
            });

        } catch (error) {

            setErro(error.message);

        }
    }

    // Formatar os valores apresentados

    function formatar(valor) {
        return Number(valor.toPrecision(10))
            .toLocaleString("pt-PT", {
                maximumSignificantDigits: 10
            });
    }

    // Código Python correspondente

    const codigoPython =
        operacao === "dividir"
            ? [
                "def dividir(a, b):",
                "    if b == 0:",
                '        raise ValueError("Divisão por zero")',
                "    return a / b"
            ].join("\n")
            : [
                `def ${operacao}(a, b):`,
                `    return a ${simbolos[operacao]} b`
            ].join("\n");

    return (
        <Container className="py-4">

            {/* Cabeçalho */}

            <div className="text-center mb-4">

                <FaCalculator size={55} color="#247650" />

                <h1 className="titulo-principal mt-3">
                    Funções
                </h1>

                <p className="lead">
                    Modularização e reutilização de código.
                </p>

            </div>

            {/* Fundamentação teórica */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>1. Aprender</h3>

                    <p>
                        Uma função é um bloco de código
                        identificado por um nome, concebido
                        para realizar uma determinada tarefa.
                    </p>

                    <p>
                        As funções permitem dividir problemas
                        complexos em problemas mais simples,
                        facilitando o desenvolvimento, os testes
                        e a manutenção das aplicações.
                    </p>

                    <Table striped bordered responsive>

                        <thead>
                            <tr>
                                <th>Conceito</th>
                                <th>Descrição</th>
                            </tr>
                        </thead>

                        <tbody>

                            <tr>
                                <td>Nome</td>
                                <td>
                                    Identificador utilizado para
                                    chamar a função.
                                </td>
                            </tr>

                            <tr>
                                <td>Parâmetros</td>
                                <td>
                                    Variáveis definidas na declaração
                                    da função.
                                </td>
                            </tr>

                            <tr>
                                <td>Argumentos</td>
                                <td>
                                    Valores fornecidos no momento
                                    da chamada da função.
                                </td>
                            </tr>

                            <tr>
                                <td>Corpo</td>
                                <td>
                                    Conjunto de instruções executadas
                                    pela função.
                                </td>
                            </tr>

                            <tr>
                                <td>return</td>
                                <td>
                                    Termina a execução da função
                                    e permite devolver um resultado.
                                </td>
                            </tr>

                            <tr>
                                <td>Âmbito</td>
                                <td>
                                    Contexto em que uma variável
                                    pode ser acedida.
                                </td>
                            </tr>

                        </tbody>

                    </Table>

                    <h5>Vantagens da modularização</h5>

                    <ul>
                        <li>Reutilização de código.</li>
                        <li>Redução da duplicação.</li>
                        <li>Maior legibilidade.</li>
                        <li>Facilidade de manutenção.</li>
                        <li>Testes independentes.</li>
                        <li>Separação de responsabilidades.</li>
                    </ul>

                </Card.Body>

            </Card>

            {/* Exemplos */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>2. Compreender</h3>

                    <h5 className="mt-3">
                        Função sem parâmetros
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "def saudacao():",
                            '    print("Bem-vindo ao CodeLab!")',
                            "",
                            "saudacao()"
                        ].join("\n")}
                    </pre>

                    <h5>Função com parâmetros</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "def saudacao(nome):",
                            '    print("Olá,", nome)',
                            "",
                            'saudacao("Ana")'
                        ].join("\n")}
                    </pre>

                    <h5>Função com valor de retorno</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "def somar(a, b):",
                            "    return a + b",
                            "",
                            "resultado = somar(5, 3)",
                            "print(resultado)  # 8"
                        ].join("\n")}
                    </pre>

                    <h5>Variáveis locais e globais</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "taxa = 0.23  # Variável global",
                            "",
                            "def calcular_iva(preco):",
                            "    iva = preco * taxa  # Variável local",
                            "    return iva",
                            "",
                            "print(calcular_iva(100))  # 23.0"
                        ].join("\n")}
                    </pre>

                    <h5>Parâmetros com valores predefinidos</h5>

                    <pre className="bg-light p-3 rounded">
                        {[
                            "def calcular_iva(preco, taxa=0.23):",
                            "    return preco * taxa",
                            "",
                            "print(calcular_iva(100))",
                            "print(calcular_iva(100, 0.06))"
                        ].join("\n")}
                    </pre>

                    <Alert variant="info">

                        <strong>print() e return não são iguais!</strong>

                        <p className="mt-2 mb-0">
                            A função print() apresenta informação
                            no ecrã. A instrução return devolve
                            um valor que poderá ser utilizado
                            noutras partes do programa.
                        </p>

                    </Alert>

                </Card.Body>

            </Card>

            {/* Calculadora modular */}

            <Card className="mb-4 shadow-sm">

                <Card.Body>

                    <h3>3. Experimentar</h3>

                    <p>
                        Seleciona uma operação matemática
                        e observa os argumentos recebidos
                        e o resultado devolvido pela função.
                    </p>

                    <Row className="g-3">

                        <Col md={6}>

                            <Form.Group controlId="numero1">

                                <Form.Label>
                                    Primeiro número
                                </Form.Label>

                                <Form.Control
                                    type="number"
                                    step="any"
                                    value={numero1}
                                    onChange={(e) => {
                                        setNumero1(e.target.value);
                                        limparResultado();
                                    }}
                                />

                            </Form.Group>

                        </Col>

                        <Col md={6}>

                            <Form.Group controlId="numero2">

                                <Form.Label>
                                    Segundo número
                                </Form.Label>

                                <Form.Control
                                    type="number"
                                    step="any"
                                    value={numero2}
                                    onChange={(e) => {
                                        setNumero2(e.target.value);
                                        limparResultado();
                                    }}
                                />

                            </Form.Group>

                        </Col>

                    </Row>

                    <Form.Group
                        controlId="operacao"
                        className="mt-3"
                    >

                        <Form.Label>Operação</Form.Label>

                        <Form.Select
                            value={operacao}
                            onChange={(e) => {
                                setOperacao(e.target.value);
                                limparResultado();
                            }}
                        >

                            <option value="somar">
                                Adição (+)
                            </option>

                            <option value="subtrair">
                                Subtração (-)
                            </option>

                            <option value="multiplicar">
                                Multiplicação (*)
                            </option>

                            <option value="dividir">
                                Divisão (/)
                            </option>

                        </Form.Select>

                    </Form.Group>

                    <Button
                        variant="success"
                        className="mt-3"
                        onClick={executarFuncao}
                    >
                        Executar função
                    </Button>

                    <h5 className="mt-4">
                        Implementação em Python
                    </h5>

                    <pre className="bg-light p-3 rounded">
                        {codigoPython}
                    </pre>

                    {erro && (

                        <Alert variant="danger">

                            <strong>Erro de execução</strong>

                            <p className="mb-0 mt-2">
                                {erro}
                            </p>

                        </Alert>

                    )}

                    {resultado !== null && (

                        <>

                            <h5>Chamada da função</h5>

                            <pre className="bg-light p-3 rounded">
                                {
                                    `resultado = ${resultado.nome}(${resultado.a}, ${resultado.b})`
                                }
                            </pre>

                            <DiagramaFuncao
                                nome={resultado.nome}
                                a={formatar(resultado.a)}
                                b={formatar(resultado.b)}
                                resultado={formatar(resultado.valor)}
                            />

                            <Alert
                                variant="success"
                                className="text-center"
                            >

                                <p className="mb-2">
                                    Valor devolvido pela função
                                </p>

                                <h2 className="mb-0">
                                    {formatar(resultado.valor)}
                                </h2>

                            </Alert>

                        </>

                    )}

                </Card.Body>

            </Card>

            {/* Questionário */}

            <Questionario
                titulo="4. Avaliar conhecimentos"
                perguntas={questionarioFuncoes}
                tema="Funções"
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

export default Funcoes;
