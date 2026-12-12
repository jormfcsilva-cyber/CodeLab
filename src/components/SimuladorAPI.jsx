
import { useState, useEffect, useRef } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert,
    Badge,
    Table,
    Spinner
} from "react-bootstrap";

import {
    FaGlobe,
    FaDatabase,
    FaPaperPlane,
    FaCode,
    FaHistory,
    FaRedo,
    FaTrash,
    FaBox
} from "react-icons/fa";

import exemplosRestAPI, {
    metodosHTTP
} from "../data/restAPI";

import {
    criarBaseDadosAPI,
    listarProdutosAPI,
    processarPedidoAPI
} from "../services/servicoAPI";

const coresMetodos = {
    GET: "primary",
    POST: "success",
    PUT: "warning",
    DELETE: "danger"
};

function formatarEuros(valor) {
    return Number(valor).toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

function SimuladorAPI() {
    const dbRef = useRef(null);
    const contadorRef = useRef(0);

    const [carregar, setCarregar] = useState(true);
    const [erroInicializacao, setErroInicializacao] =
        useState("");

    const [versaoBD, setVersaoBD] = useState(0);
    const [exemplo, setExemplo] = useState("1");
    const [metodo, setMetodo] = useState("GET");
    const [endpoint, setEndpoint] =
        useState("/api/produtos");

    const [corpo, setCorpo] = useState("");
    const [resposta, setResposta] = useState(null);
    const [produtos, setProdutos] = useState([]);
    const [historico, setHistorico] = useState([]);

    // Inicializar a base de dados
    useEffect(() => {
        let ativo = true;
        let dbLocal = null;

        async function inicializar() {
            setCarregar(true);
            setErroInicializacao("");

            try {
                dbLocal = await criarBaseDadosAPI();

                if (!ativo) {
                    dbLocal.close();
                    return;
                }

                const registos = listarProdutosAPI(dbLocal);

                dbRef.current = dbLocal;
                setProdutos(registos);

            } catch (erro) {
                if (dbLocal) {
                    dbLocal.close();
                    dbLocal = null;
                }

                if (ativo) {
                    dbRef.current = null;
                    setErroInicializacao(erro.message);
                }
            } finally {
                if (ativo) {
                    setCarregar(false);
                }
            }
        }

        inicializar();

        return () => {
            ativo = false;

            if (dbLocal) {
                if (dbRef.current === dbLocal) {
                    dbRef.current = null;
                }

                dbLocal.close();
                dbLocal = null;
            }
        };
    }, [versaoBD]);

    // Selecionar um exemplo
    function selecionarExemplo(id) {
        setExemplo(id);

        const selecionado = exemplosRestAPI.find(
            item => String(item.id) === id
        );

        if (!selecionado) return;

        setMetodo(selecionado.metodo);
        setEndpoint(selecionado.endpoint);
        setCorpo(selecionado.corpo);
        setResposta(null);
    }

    // Enviar um pedido
    function enviarPedido() {
        if (!dbRef.current) return;

        const inicio = performance.now();

        const resultado = processarPedidoAPI(
            dbRef.current,
            metodo,
            endpoint,
            corpo
        );

        const duracao = performance.now() - inicio;

        setResposta({
            ...resultado,
            duracao
        });

        setProdutos(
            listarProdutosAPI(dbRef.current)
        );

        contadorRef.current += 1;

        const pedido = {
            id: contadorRef.current,
            hora: new Date().toLocaleTimeString("pt-PT"),
            metodo,
            endpoint,
            status: resultado.status,
            statusText: resultado.statusText,
            duracao
        };

        setHistorico(anterior =>
            [pedido, ...anterior].slice(0, 20)
        );
    }

    // Limpar o editor
    function limparEditor() {
        setExemplo("");
        setMetodo("GET");
        setEndpoint("");
        setCorpo("");
        setResposta(null);
    }

    // Reiniciar o laboratório
    function reiniciarLaboratorio() {
        setCarregar(true);
        setExemplo("1");
        setMetodo("GET");
        setEndpoint("/api/produtos");
        setCorpo("");
        setResposta(null);
        setHistorico([]);
        setProdutos([]);
        contadorRef.current = 0;
        setVersaoBD(anterior => anterior + 1);
    }

    const exemploAtual = exemplosRestAPI.find(
        item => String(item.id) === exemplo
    );

    return (
        <Card className="shadow-sm mb-4">
            <Card.Body>

                {/* Cabeçalho */}
                <div
                    className="text-white rounded p-4 mb-4"
                    style={{ backgroundColor: "#19543f" }}
                >
                    <h3>
                        <FaGlobe className="me-2" />
                        CodeLab — API Lab
                    </h3>

                    <p className="mb-2">
                        Laboratório de comunicação HTTP e REST
                    </p>

                    <Badge bg="light" text="success">
                        <FaDatabase className="me-1" />
                        REST simulada — SQLite real
                    </Badge>
                </div>

                <Alert variant="info">
                    Seleciona um método HTTP, define o endpoint
                    e envia um pedido. Observa a resposta JSON
                    e as alterações na base de dados.
                </Alert>

                {carregar && (
                    <Alert variant="info">
                        <Spinner
                            animation="border"
                            size="sm"
                            className="me-2"
                        />
                        A inicializar a base de dados...
                    </Alert>
                )}

                {erroInicializacao && (
                    <Alert variant="danger">
                        {erroInicializacao}
                    </Alert>
                )}

                <Row className="g-3">

                    {/* Pedido */}
                    <Col lg={6}>
                        <Card className="h-100 bg-light">
                            <Card.Body>
                                <h5 className="text-success mb-3">
                                    <FaPaperPlane className="me-2" />
                                    Pedido HTTP
                                </h5>

                                <Form.Group className="mb-3">
                                    <Form.Label>
                                        Selecionar exemplo
                                    </Form.Label>

                                    <Form.Select
                                        value={exemplo}
                                        onChange={e =>
                                            selecionarExemplo(
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="">
                                            Pedido personalizado
                                        </option>

                                        {exemplosRestAPI.map(item => (
                                            <option
                                                key={item.id}
                                                value={item.id}
                                            >
                                                {item.titulo}
                                            </option>
                                        ))}
                                    </Form.Select>

                                    {exemploAtual && (
                                        <Form.Text>
                                            {exemploAtual.descricao}
                                        </Form.Text>
                                    )}
                                </Form.Group>

                                <Row className="g-2 mb-3">
                                    <Col xs={4} md={3}>
                                        <Form.Label>
                                            Método
                                        </Form.Label>

                                        <Form.Select
                                            value={metodo}
                                            className={
                                                `fw-bold text-${coresMetodos[metodo]}`
                                            }
                                            onChange={e => {
                                                setMetodo(e.target.value);
                                                setExemplo("");
                                                setResposta(null);
                                            }}
                                        >
                                            {metodosHTTP.map(item => (
                                                <option
                                                    key={item}
                                                    value={item}
                                                >
                                                    {item}
                                                </option>
                                            ))}
                                        </Form.Select>
                                    </Col>

                                    <Col xs={8} md={9}>
                                        <Form.Label>
                                            Endpoint
                                        </Form.Label>

                                        <Form.Control
                                            value={endpoint}
                                            placeholder="/api/produtos"
                                            onChange={e => {
                                                setEndpoint(e.target.value);
                                                setExemplo("");
                                                setResposta(null);
                                            }}
                                        />
                                    </Col>
                                </Row>

                                {(metodo === "POST" ||
                                    metodo === "PUT") && (
                                        <Form.Group className="mb-3">
                                            <Form.Label>
                                                Body — application/json
                                            </Form.Label>

                                            <Form.Control
                                                as="textarea"
                                                rows={8}
                                                value={corpo}
                                                spellCheck={false}
                                                className="bg-dark text-light font-monospace"
                                                onChange={e => {
                                                    setCorpo(e.target.value);
                                                    setExemplo("");
                                                    setResposta(null);
                                                }}
                                            />
                                        </Form.Group>
                                    )}

                                <div className="d-flex flex-wrap gap-2">
                                    <Button
                                        variant="success"
                                        disabled={
                                            carregar ||
                                            !!erroInicializacao ||
                                            !endpoint.trim()
                                        }
                                        onClick={enviarPedido}
                                    >
                                        <FaPaperPlane className="me-1" />
                                        Enviar pedido
                                    </Button>

                                    <Button
                                        variant="outline-secondary"
                                        onClick={limparEditor}
                                    >
                                        <FaTrash className="me-1" />
                                        Limpar
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>

                    {/* Resposta */}
                    <Col lg={6}>
                        <Card className="h-100">
                            <Card.Body>
                                <h5 className="text-success mb-3">
                                    <FaCode className="me-2" />
                                    Resposta HTTP
                                </h5>

                                {resposta ? (
                                    <>
                                        <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                                            <Badge
                                                bg={
                                                    resposta.sucesso
                                                        ? "success"
                                                        : "danger"
                                                }
                                                className="fs-6"
                                            >
                                                {resposta.status}{" "}
                                                {resposta.statusText}
                                            </Badge>

                                            <small className="text-muted">
                                                {resposta.duracao.toFixed(2)} ms
                                            </small>
                                        </div>

                                        <h6>Headers</h6>

                                        <pre className="bg-light border rounded p-2">
                                            {Object.entries(
                                                resposta.headers
                                            ).map(
                                                ([chave, valor]) =>
                                                    `${chave}: ${valor}`
                                            ).join("\n") ||
                                                "Sem cabeçalhos adicionais"}
                                        </pre>

                                        <h6>Body — JSON</h6>

                                        <pre
                                            className="bg-dark text-light p-3 rounded"
                                            style={{
                                                maxHeight: "350px",
                                                overflow: "auto"
                                            }}
                                        >
                                            <code>
                                                {resposta.status === 204
                                                    ? "// Sem corpo de resposta"
                                                    : JSON.stringify(
                                                        resposta.dados,
                                                        null,
                                                        4
                                                    )}
                                            </code>
                                        </pre>
                                    </>
                                ) : (
                                    <Alert variant="secondary">
                                        Envia um pedido para visualizar
                                        a resposta HTTP.
                                    </Alert>
                                )}
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Instrução SQL */}
                {resposta?.sql && (
                    <Card className="mt-4">
                        <Card.Body>
                            <h5 className="text-success">
                                <FaDatabase className="me-2" />
                                Instrução SQL associada
                            </h5>

                            <pre className="bg-dark text-light p-3 rounded mb-2">
                                <code>{resposta.sql}</code>
                            </pre>

                            <small className="text-muted">
                                Os símbolos ? representam parâmetros
                                enviados separadamente ao motor SQL.
                            </small>
                        </Card.Body>
                    </Card>
                )}

                {/* Base de dados */}
                <Card className="mt-4">
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="text-success mb-0">
                                <FaBox className="me-2" />
                                Base de dados — Produtos
                            </h5>

                            <Badge bg="success">
                                {produtos.length} registos
                            </Badge>
                        </div>

                        <Table
                            striped
                            bordered
                            hover
                            responsive
                            className="mb-0"
                        >
                            <thead className="table-success">
                                <tr>
                                    <th>ID</th>
                                    <th>Produto</th>
                                    <th>Preço</th>
                                    <th>Stock</th>
                                </tr>
                            </thead>

                            <tbody>
                                {produtos.map(produto => (
                                    <tr key={produto.id}>
                                        <td>{produto.id}</td>
                                        <td>{produto.nome}</td>
                                        <td>
                                            {formatarEuros(produto.preco)}
                                        </td>
                                        <td>
                                            <Badge
                                                bg={
                                                    produto.stock > 0
                                                        ? "success"
                                                        : "danger"
                                                }
                                            >
                                                {produto.stock}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}

                                {produtos.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="text-center text-muted"
                                        >
                                            Não existem produtos.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </Card.Body>
                </Card>

                {/* Histórico */}
                <Card className="mt-4">
                    <Card.Body>
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="text-success mb-0">
                                <FaHistory className="me-2" />
                                Histórico de pedidos
                            </h5>

                            <Button
                                size="sm"
                                variant="outline-secondary"
                                disabled={historico.length === 0}
                                onClick={() => setHistorico([])}
                            >
                                Limpar histórico
                            </Button>
                        </div>

                        {historico.length === 0 ? (
                            <p className="text-muted mb-0">
                                Ainda não foram efetuados pedidos.
                            </p>
                        ) : (
                            <Table
                                striped
                                bordered
                                responsive
                                className="mb-0"
                            >
                                <thead className="table-success">
                                    <tr>
                                        <th>Hora</th>
                                        <th>Método</th>
                                        <th>Endpoint</th>
                                        <th>Estado</th>
                                        <th>Tempo</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {historico.map(pedido => (
                                        <tr key={pedido.id}>
                                            <td>{pedido.hora}</td>
                                            <td>
                                                <Badge
                                                    bg={coresMetodos[pedido.metodo]}
                                                    text={
                                                        pedido.metodo === "PUT"
                                                            ? "dark"
                                                            : undefined
                                                    }
                                                >
                                                    {pedido.metodo}
                                                </Badge>
                                            </td>

                                            <td>{pedido.endpoint}</td>

                                            <td>
                                                <Badge
                                                    bg={
                                                        pedido.status < 300
                                                            ? "success"
                                                            : "danger"
                                                    }
                                                >
                                                    {pedido.status}{" "}
                                                    {pedido.statusText}
                                                </Badge>
                                            </td>

                                            <td>
                                                {pedido.duracao.toFixed(2)} ms
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        )}
                    </Card.Body>
                </Card>

                <Button
                    variant="outline-danger"
                    className="mt-4"
                    disabled={carregar}
                    onClick={reiniciarLaboratorio}
                >
                    <FaRedo className="me-2" />
                    Reiniciar laboratório
                </Button>

                <Alert variant="info" className="mt-4 mb-0">
                    <strong>Nota técnica:</strong> os pedidos HTTP
                    são simulados localmente. As instruções SQL são
                    executadas realmente pelo SQLite através do sql.js
                    e WebAssembly. Os dados não são guardados
                    permanentemente. O tempo apresentado corresponde
                    ao processamento local, não à latência de rede.
                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorAPI;
