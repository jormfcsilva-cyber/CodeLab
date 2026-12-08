import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert,
    Table,
    Badge
} from "react-bootstrap";

import {
    FaWallet,
    FaPlusCircle,
    FaMinusCircle,
    FaSearch,
    FaRedo,
    FaHistory,
    FaArrowDown,
    FaArrowUp
} from "react-icons/fa";

import ContaBancaria from "../utils/contaBancaria";

// Formatação de valores monetários

function formatarEuros(valor) {

    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

function SimuladorContaBancaria() {

    const [conta, setConta] = useState(
        () => new ContaBancaria("Ana Silva", 1000)
    );

    const [valor, setValor] = useState("100");

    const [historico, setHistorico] = useState([]);

    const [mensagem, setMensagem] = useState("");

    const [tipoMensagem, setTipoMensagem] = useState("success");

    // Executar uma operação bancária

    function executarOperacao(tipo) {

        const valorNumerico = Number(valor);

        // Criar uma nova instância com o estado atual

        const novaConta = new ContaBancaria(
            conta.titular,
            conta.consultarSaldo()
        );

        let resultado;

        if (tipo === "deposito") {

            resultado = novaConta.depositar(valorNumerico);

        } else {

            resultado = novaConta.levantar(valorNumerico);
        }

        // Apresentar o resultado da operação

        setMensagem(resultado.mensagem);

        setTipoMensagem(
            resultado.sucesso ? "success" : "danger"
        );

        // Não atualizar a conta se a operação for inválida

        if (!resultado.sucesso) {
            return;
        }

        // Atualizar o estado da conta

        setConta(novaConta);

        // Criar um novo movimento

        const movimento = {

            id: crypto.randomUUID(),

            tipo: tipo,

            valor: valorNumerico,

            saldo: novaConta.consultarSaldo(),

            hora: new Date().toLocaleTimeString("pt-PT")
        };

        // Adicionar o movimento ao histórico

        setHistorico(lista => [
            movimento,
            ...lista
        ]);
    }

    // Consultar o saldo

    function consultarSaldo() {

        setMensagem(
            `Saldo disponível: ${formatarEuros(
                conta.consultarSaldo()
            )}`
        );

        setTipoMensagem("info");
    }

    // Reiniciar o simulador

    function reiniciar() {

        setConta(
            new ContaBancaria("Ana Silva", 1000)
        );

        setValor("100");

        setHistorico([]);

        setMensagem("");

        setTipoMensagem("success");
    }

    return (

        <div className="my-4">

            <h4 className="text-center mb-4">
                Simulador — Conta bancária
            </h4>

            <Row className="g-4">

                {/* Diagrama da classe */}

                <Col lg={4}>

                    <Card
                        className="shadow-sm h-100"
                        style={{
                            borderColor: "#247650"
                        }}
                    >

                        <Card.Header
                            className="text-center"
                            style={{
                                backgroundColor: "#247650",
                                color: "white"
                            }}
                        >

                            <FaWallet size={30} />

                            <div className="small mt-2">
                                «class»
                            </div>

                            <h5 className="mb-1">
                                ContaBancaria
                            </h5>

                        </Card.Header>

                        <Card.Body
                            style={{
                                backgroundColor: "#e4f1ea"
                            }}
                        >

                            <h6 className="text-success">
                                Atributos
                            </h6>

                            <div>+ titular : string</div>

                            <div>+ saldo : float</div>

                            <hr />

                            <h6 className="text-success">
                                Métodos
                            </h6>

                            <div>+ depositar(valor)</div>

                            <div>+ levantar(valor)</div>

                            <div>+ consultarSaldo()</div>

                            <div>+ validarValor(valor)</div>

                        </Card.Body>

                    </Card>

                </Col>

                {/* Simulador da conta */}

                <Col lg={8}>

                    <Card
                        className="shadow-sm h-100"
                        style={{
                            borderColor: "#247650"
                        }}
                    >

                        <Card.Header
                            style={{
                                backgroundColor: "#247650",
                                color: "white"
                            }}
                        >

                            <FaWallet className="me-2" />

                            <strong>conta1</strong>

                            <div className="small">
                                Instância de ContaBancaria
                            </div>

                        </Card.Header>

                        <Card.Body>

                            <p>
                                <strong>Titular:</strong>{" "}
                                {conta.titular}
                            </p>

                            <div
                                className="p-3 rounded mb-4"
                                style={{
                                    backgroundColor: "#e4f1ea"
                                }}
                            >

                                <div className="text-muted">
                                    Saldo atual
                                </div>

                                <h2
                                    className="mb-0"
                                    style={{
                                        color: "#247650"
                                    }}
                                >
                                    {formatarEuros(
                                        conta.consultarSaldo()
                                    )}
                                </h2>

                            </div>

                            <Form.Group controlId="valorOperacao">

                                <Form.Label>
                                    Valor da operação (€)
                                </Form.Label>

                                <Form.Control
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={valor}
                                    onChange={e =>
                                        setValor(e.target.value)
                                    }
                                    placeholder="Introduz um valor"
                                />

                            </Form.Group>

                            <Row className="g-2 mt-2">

                                <Col sm={6}>

                                    <Button
                                        variant="success"
                                        className="w-100"
                                        onClick={() =>
                                            executarOperacao("deposito")
                                        }
                                    >

                                        <FaPlusCircle className="me-2" />

                                        Depositar

                                    </Button>

                                </Col>

                                <Col sm={6}>

                                    <Button
                                        variant="outline-danger"
                                        className="w-100"
                                        onClick={() =>
                                            executarOperacao("levantamento")
                                        }
                                    >

                                        <FaMinusCircle className="me-2" />

                                        Levantar

                                    </Button>

                                </Col>

                            </Row>

                            <Button
                                variant="outline-secondary"
                                className="w-100 mt-2"
                                onClick={consultarSaldo}
                            >

                                <FaSearch className="me-2" />

                                consultarSaldo()

                            </Button>

                            {mensagem && (

                                <Alert
                                    variant={tipoMensagem}
                                    className="mt-3 mb-0"
                                >

                                    {mensagem}

                                </Alert>

                            )}

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            {/* Histórico de operações */}

            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <h5 className="text-success mb-3">

                        <FaHistory className="me-2" />

                        Histórico de operações

                        <Badge
                            bg="success"
                            className="ms-2"
                        >
                            {historico.length}
                        </Badge>

                    </h5>

                    {historico.length === 0 ? (

                        <p className="text-muted mb-0">
                            Ainda não foram efetuadas operações.
                        </p>

                    ) : (

                        <Table
                            responsive
                            striped
                            hover
                            className="align-middle"
                        >

                            <thead>

                                <tr>
                                    <th>Hora</th>
                                    <th>Operação</th>
                                    <th>Valor</th>
                                    <th>Saldo</th>
                                </tr>

                            </thead>

                            <tbody>

                                {historico.map(movimento => (

                                    <tr key={movimento.id}>

                                        <td>
                                            {movimento.hora}
                                        </td>

                                        <td>

                                            {movimento.tipo === "deposito" ? (

                                                <span className="text-success">

                                                    <FaArrowDown className="me-2" />

                                                    Depósito

                                                </span>

                                            ) : (

                                                <span className="text-danger">

                                                    <FaArrowUp className="me-2" />

                                                    Levantamento

                                                </span>

                                            )}

                                        </td>

                                        <td
                                            className={
                                                movimento.tipo === "deposito"
                                                    ? "text-success"
                                                    : "text-danger"
                                            }
                                        >

                                            {movimento.tipo === "deposito"
                                                ? "+"
                                                : "-"}

                                            {formatarEuros(movimento.valor)}

                                        </td>

                                        <td>

                                            {formatarEuros(movimento.saldo)}

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </Table>

                    )}

                </Card.Body>

            </Card>

            {/* Estado atual do objeto */}

            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <h5 className="text-success">
                        Estado atual do objeto
                    </h5>

                    <pre className="bg-dark text-light p-3 rounded mb-0">

                        <code>{`conta1.titular = "${conta.titular}"
conta1.saldo = ${conta.consultarSaldo().toFixed(2)}`}</code>

                    </pre>

                </Card.Body>

            </Card>

            {/* Reiniciar simulador */}

            <Button
                variant="outline-secondary"
                className="mt-3"
                onClick={reiniciar}
            >

                <FaRedo className="me-2" />

                Reiniciar simulador

            </Button>

        </div>

    );
}

export default SimuladorContaBancaria;