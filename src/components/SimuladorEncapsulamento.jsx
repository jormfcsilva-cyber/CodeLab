import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert
} from "react-bootstrap";

import {
    FaLock,
    FaUnlock,
    FaShieldAlt,
    FaExclamationTriangle,
    FaCheckCircle,
    FaRedo,
    FaPlusCircle,
    FaMinusCircle
} from "react-icons/fa";

import ContaBancaria from "../utils/contaBancaria";
import ContaEncapsulada from "../utils/contaEncapsulada";

// Formatar valores monetários

function formatarEuros(valor) {

    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

function SimuladorEncapsulamento() {

    const [contaPublica, setContaPublica] = useState(
        () => new ContaBancaria("Ana Silva", 1000)
    );

    const [contaPrivada, setContaPrivada] = useState(
        () => new ContaEncapsulada("Ana Silva", 1000)
    );

    const [novoSaldo, setNovoSaldo] = useState("-5000");

    const [valorOperacao, setValorOperacao] = useState("100");

    const [mensagemPublica, setMensagemPublica] = useState("");

    const [mensagemPrivada, setMensagemPrivada] = useState("");

    const [mensagemOperacao, setMensagemOperacao] = useState("");

    const [tipoPublico, setTipoPublico] = useState("info");

    const [tipoOperacao, setTipoOperacao] = useState("success");

    // Alterar diretamente o atributo público

    function alterarSaldoPublico() {

        const valor = Number(novoSaldo);

        if (
            novoSaldo.trim() === "" ||
            !Number.isFinite(valor)
        ) {

            setMensagemPublica("Introduz um valor numérico válido.");
            setTipoPublico("danger");
            return;
        }

        const novaConta = new ContaBancaria(
            contaPublica.titular,
            contaPublica.consultarSaldo()
        );

        // Acesso direto ao atributo público

        novaConta.saldo = valor;

        setContaPublica(novaConta);

        if (valor < 0) {

            setMensagemPublica(
                "O saldo foi alterado diretamente. " +
                "A conta encontra-se num estado inválido!"
            );

            setTipoPublico("danger");

        } else {

            setMensagemPublica(
                "O atributo público foi alterado diretamente, " +
                "sem passar pelos métodos de validação."
            );

            setTipoPublico("warning");
        }
    }

    // Representar uma tentativa de acesso privado

    function tentarAlterarSaldoPrivado() {

        // A instrução contaPrivada.#saldo = valor
        // seria inválida fora da classe.

        setMensagemPrivada(
            "Acesso direto ao atributo #saldo não permitido. " +
            "O saldo da conta mantém-se inalterado."
        );
    }

    // Executar operações autorizadas

    function executarOperacao(tipo) {

        const valor = Number(valorOperacao);

        const novaConta = new ContaEncapsulada(
            contaPrivada.consultarTitular(),
            contaPrivada.consultarSaldo()
        );

        let resultado;

        if (tipo === "deposito") {

            resultado = novaConta.depositar(valor);

        } else {

            resultado = novaConta.levantar(valor);
        }

        setMensagemOperacao(resultado.mensagem);

        setTipoOperacao(
            resultado.sucesso ? "success" : "danger"
        );

        if (resultado.sucesso) {

            setContaPrivada(novaConta);
        }
    }

    // Reiniciar o simulador

    function reiniciar() {

        setContaPublica(
            new ContaBancaria("Ana Silva", 1000)
        );

        setContaPrivada(
            new ContaEncapsulada("Ana Silva", 1000)
        );

        setNovoSaldo("-5000");
        setValorOperacao("100");

        setMensagemPublica("");
        setMensagemPrivada("");
        setMensagemOperacao("");

        setTipoPublico("info");
        setTipoOperacao("success");
    }

    return (

        <div className="my-4">

            <h4 className="text-center mb-4">
                Encapsulamento — Comparar e experimentar
            </h4>

            {/* Comparação das duas contas */}

            <Row className="g-4">

                {/* Conta com atributos públicos */}

                <Col md={6}>

                    <Card className="h-100 shadow-sm border-danger">

                        <Card.Header
                            className="text-center bg-danger text-white"
                        >

                            <FaUnlock size={30} />

                            <h5 className="mt-2 mb-1">
                                Conta pública
                            </h5>

                            <small>ContaBancaria</small>

                        </Card.Header>

                        <Card.Body>

                            <h6 className="text-danger">
                                Atributos públicos
                            </h6>

                            <div>+ titular : string</div>

                            <div>+ saldo : float</div>

                            <hr />

                            <p>
                                <strong>Titular:</strong>{" "}
                                {contaPublica.titular}
                            </p>

                            <div className="text-muted">
                                Saldo atual
                            </div>

                            <h2
                                className={
                                    contaPublica.saldo < 0
                                        ? "text-danger"
                                        : "text-success"
                                }
                            >

                                {formatarEuros(
                                    contaPublica.consultarSaldo()
                                )}

                            </h2>

                            {contaPublica.saldo < 0 ? (

                                <Alert
                                    variant="danger"
                                    className="mb-0"
                                >

                                    <FaExclamationTriangle
                                        className="me-2"
                                    />

                                    Estado inválido

                                </Alert>

                            ) : (

                                <Alert
                                    variant="success"
                                    className="mb-0"
                                >

                                    <FaCheckCircle className="me-2" />

                                    Saldo não negativo

                                </Alert>

                            )}

                        </Card.Body>

                    </Card>

                </Col>

                {/* Conta com atributos privados */}

                <Col md={6}>

                    <Card className="h-100 shadow-sm border-success">

                        <Card.Header
                            className="text-center text-white"
                            style={{
                                backgroundColor: "#247650"
                            }}
                        >

                            <FaLock size={30} />

                            <h5 className="mt-2 mb-1">
                                Conta encapsulada
                            </h5>

                            <small>ContaEncapsulada</small>

                        </Card.Header>

                        <Card.Body>

                            <h6 className="text-success">
                                Atributos privados
                            </h6>

                            <div>− titular : string</div>

                            <div>− saldo : float</div>

                            <hr />

                            <p>
                                <strong>Titular:</strong>{" "}
                                {contaPrivada.consultarTitular()}
                            </p>

                            <div className="text-muted">
                                Saldo atual
                            </div>

                            <h2 className="text-success">

                                {formatarEuros(
                                    contaPrivada.consultarSaldo()
                                )}

                            </h2>

                            <Alert
                                variant="success"
                                className="mb-0"
                            >

                                <FaShieldAlt className="me-2" />

                                Estado protegido

                            </Alert>

                        </Card.Body>

                    </Card>

                </Col>

            </Row>

            {/* Experiência 1 */}

            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <h5 className="text-success">

                        Experiência 1 — Alteração direta do atributo

                    </h5>

                    <p>

                        Tenta alterar diretamente o saldo das
                        duas contas e observa os resultados.

                    </p>

                    <Form.Group controlId="novoSaldo">

                        <Form.Label>
                            Novo saldo pretendido (€)
                        </Form.Label>

                        <Form.Control
                            type="number"
                            value={novoSaldo}
                            onChange={e =>
                                setNovoSaldo(e.target.value)
                            }
                        />

                    </Form.Group>

                    <Row className="g-3 mt-2">

                        <Col md={6}>

                            <Button
                                variant="outline-danger"
                                className="w-100"
                                onClick={alterarSaldoPublico}
                            >

                                <FaUnlock className="me-2" />

                                Alterar saldo público

                            </Button>

                            <pre className="bg-dark text-light p-3 rounded mt-3">

                                <code>{`contaPublica.saldo = ${novoSaldo}`}</code>

                            </pre>

                            {mensagemPublica && (

                                <Alert variant={tipoPublico}>

                                    {mensagemPublica}

                                </Alert>

                            )}

                        </Col>

                        <Col md={6}>

                            <Button
                                variant="outline-success"
                                className="w-100"
                                onClick={tentarAlterarSaldoPrivado}
                            >

                                <FaLock className="me-2" />

                                Tentar alterar #saldo

                            </Button>

                            <pre className="bg-dark text-light p-3 rounded mt-3">

                                <code>{`contaPrivada.#saldo = ${novoSaldo}`}</code>

                            </pre>

                            {mensagemPrivada && (

                                <Alert variant="danger">

                                    <FaShieldAlt className="me-2" />

                                    {mensagemPrivada}

                                    <hr />

                                    <strong>
                                        SyntaxError
                                    </strong>

                                    <div className="small">
                                        Representação didática do erro
                                        de acesso a um campo privado.
                                    </div>

                                </Alert>

                            )}

                        </Col>

                    </Row>

                </Card.Body>

            </Card>

            {/* Experiência 2 */}

            <Card className="shadow-sm mt-4">

                <Card.Body>

                    <h5 className="text-success">

                        Experiência 2 — Acesso através de métodos

                    </h5>

                    <p>

                        Utiliza os métodos públicos para modificar
                        o saldo da conta encapsulada.

                    </p>

                    <Form.Group controlId="valorOperacaoEncapsulada">

                        <Form.Label>
                            Valor da operação (€)
                        </Form.Label>

                        <Form.Control
                            type="number"
                            step="0.01"
                            value={valorOperacao}
                            onChange={e =>
                                setValorOperacao(e.target.value)
                            }
                        />

                    </Form.Group>

                    <Row className="g-3 mt-2">

                        <Col md={6}>

                            <Button
                                variant="success"
                                className="w-100"
                                onClick={() =>
                                    executarOperacao("deposito")
                                }
                            >

                                <FaPlusCircle className="me-2" />

                                depositar()

                            </Button>

                        </Col>

                        <Col md={6}>

                            <Button
                                variant="outline-success"
                                className="w-100"
                                onClick={() =>
                                    executarOperacao("levantamento")
                                }
                            >

                                <FaMinusCircle className="me-2" />

                                levantar()

                            </Button>

                        </Col>

                    </Row>

                    {mensagemOperacao && (

                        <Alert
                            variant={tipoOperacao}
                            className="mt-3"
                        >

                            {mensagemOperacao}

                        </Alert>

                    )}

                    <div
                        className="p-3 rounded mt-4"
                        style={{
                            backgroundColor: "#e4f1ea"
                        }}
                    >

                        <div className="text-muted">
                            Saldo da conta encapsulada
                        </div>

                        <h3 className="text-success mb-0">

                            {formatarEuros(
                                contaPrivada.consultarSaldo()
                            )}

                        </h3>

                    </div>

                    <pre className="bg-dark text-light p-3 rounded mt-3 mb-0">

                        <code>{`contaPrivada.consultarSaldo()
// Resultado: ${contaPrivada.consultarSaldo().toFixed(2)}`}</code>

                    </pre>

                </Card.Body>

            </Card>

            {/* Conclusão pedagógica */}

            <Alert variant="info" className="mt-4">

                <h5>
                    <FaShieldAlt className="me-2" />

                    Conclusão
                </h5>

                <p className="mb-0">

                    O encapsulamento protege os atributos
                    contra alterações diretas indevidas.

                    Os métodos públicos constituem uma interface
                    controlada para consultar e modificar
                    o estado do objeto.

                </p>

            </Alert>

            <Button
                variant="outline-secondary"
                onClick={reiniciar}
            >

                <FaRedo className="me-2" />

                Reiniciar simulador

            </Button>

        </div>

    );
}

export default SimuladorEncapsulamento;