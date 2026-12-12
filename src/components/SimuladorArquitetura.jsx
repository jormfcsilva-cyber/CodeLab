import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Alert,
    Form,
    Badge,
    ProgressBar,
    Table
} from "react-bootstrap";

import {
    FaDesktop,
    FaGlobe,
    FaServer,
    FaDatabase,
    FaFileCode,
    FaArrowDown,
    FaCheckCircle,
    FaPlay,
    FaStepForward,
    FaRedo
} from "react-icons/fa";

const produtos = [
    { id: 1, nome: "Teclado", preco: 24.90 },
    { id: 2, nome: "Rato", preco: 14.90 },
    { id: 3, nome: "Monitor", preco: 149.90 }
];

const cenarios = {
    sucesso: {
        titulo: "Pedido bem-sucedido",
        endpoint: "/api/produtos",
        sql: "SELECT * FROM Produtos;",
        codigo: 200,
        estado: "OK",
        resposta: produtos,
        descricaoBD: "A base de dados devolve três registos.",
        descricaoFinal: "O frontend apresenta os produtos recebidos."
    },

    inexistente: {
        titulo: "Produto inexistente",
        endpoint: "/api/produtos/999",
        sql: "SELECT * FROM Produtos WHERE id = 999;",
        codigo: 404,
        estado: "Not Found",
        resposta: {
            erro: "Produto não encontrado."
        },
        descricaoBD: "A consulta não devolve nenhum registo.",
        descricaoFinal: "O frontend informa que o produto não existe."
    },

    erro: {
        titulo: "Erro interno do servidor",
        endpoint: "/api/produtos",
        sql: "SELECT * FROM Produtos;",
        codigo: 500,
        estado: "Internal Server Error",
        resposta: {
            erro: "Erro interno do servidor."
        },
        descricaoBD: "A ligação à base de dados falhou.",
        descricaoFinal: "O frontend apresenta uma mensagem de erro."
    }
};

function obterEtapas(cenario) {

    return [
        {
            titulo: "Frontend — React",
            icone: FaDesktop,
            descricao:
                "O utilizador solicita informação através da interface.",
            codigo: `fetch("${cenario.endpoint}")`
        },
        {
            titulo: "Comunicação HTTP",
            icone: FaGlobe,
            descricao:
                "O navegador envia um pedido HTTP ao servidor.",
            codigo: `GET ${cenario.endpoint}`
        },
        {
            titulo: "Backend — Node.js / Express",
            icone: FaServer,
            descricao:
                "O servidor recebe o pedido e solicita os dados ao SGBD.",
            codigo: cenario.sql
        },
        {
            titulo: "Base de dados — MySQL",
            icone: FaDatabase,
            descricao: cenario.descricaoBD,
            codigo:
                cenario.codigo === 200
                    ? "3 registos encontrados"
                    : cenario.codigo === 404
                        ? "0 registos encontrados"
                        : "Erro de ligação à base de dados"
        },
        {
            titulo: "Backend — Resposta HTTP e JSON",
            icone: FaFileCode,
            descricao:
                "O servidor constrói e devolve a resposta HTTP.",
            codigo:
                `HTTP ${cenario.codigo} ${cenario.estado}\n\n` +
                JSON.stringify(cenario.resposta, null, 2)
        },
        {
            titulo: "Frontend — Apresentação",
            icone: FaDesktop,
            descricao: cenario.descricaoFinal,
            codigo:
                cenario.codigo === 200
                    ? "Atualizar a interface com os produtos."
                    : cenario.resposta.erro
        }
    ];
}

function SimuladorArquitetura() {

    const [tipoCenario, setTipoCenario] =
        useState("sucesso");

    const [passo, setPasso] =
        useState(-1);

    const cenario = cenarios[tipoCenario];

    const etapas = obterEtapas(cenario);

    const concluido = passo === etapas.length - 1;

    function selecionarCenario(evento) {

        setTipoCenario(evento.target.value);
        setPasso(-1);
    }

    function avancar() {

        setPasso(anterior =>
            Math.min(anterior + 1, etapas.length - 1)
        );
    }

    function reiniciar() {

        setPasso(-1);
    }

    return (

        <Card className="shadow-sm">

            <Card.Body>

                <h4 className="text-success mb-3">
                    <FaServer className="me-2" />
                    Simulador de arquitetura
                </h4>

                <Alert variant="info">
                    Acompanha o percurso de um pedido
                    entre o frontend, o backend e a base
                    de dados do CodeLab Shop.
                </Alert>

                <Form.Group className="mb-4">

                    <Form.Label>
                        Selecionar cenário de execução
                    </Form.Label>

                    <Form.Select
                        value={tipoCenario}
                        onChange={selecionarCenario}
                    >
                        <option value="sucesso">
                            HTTP 200 — Pedido bem-sucedido
                        </option>

                        <option value="inexistente">
                            HTTP 404 — Produto inexistente
                        </option>

                        <option value="erro">
                            HTTP 500 — Erro interno do servidor
                        </option>
                    </Form.Select>

                </Form.Group>

                <Row className="g-4">

                    <Col lg={7}>

                        {etapas.map((etapa, indice) => {

                            const Icone = etapa.icone;

                            const ativa = passo === indice;

                            const terminada = passo > indice;

                            return (

                                <div key={indice}>

                                    <Card
                                        className={
                                            ativa
                                                ? "border-success bg-success-subtle"
                                                : "bg-light"
                                        }
                                    >

                                        <Card.Body>

                                            <div className="d-flex align-items-center gap-3">

                                                <Icone
                                                    size={28}
                                                    color="#247650"
                                                />

                                                <div className="flex-grow-1">

                                                    <strong>
                                                        {indice + 1}. {etapa.titulo}
                                                    </strong>

                                                    {ativa && (
                                                        <Badge
                                                            bg="success"
                                                            className="ms-2"
                                                        >
                                                            Em execução
                                                        </Badge>
                                                    )}

                                                </div>

                                                {terminada && (
                                                    <FaCheckCircle
                                                        className="text-success"
                                                    />
                                                )}

                                            </div>

                                            {ativa && (

                                                <div className="mt-3">

                                                    <p>
                                                        {etapa.descricao}
                                                    </p>

                                                    <pre className="bg-dark text-light p-3 rounded mb-0">
                                                        <code>
                                                            {etapa.codigo}
                                                        </code>
                                                    </pre>

                                                </div>

                                            )}

                                        </Card.Body>

                                    </Card>

                                    {indice < etapas.length - 1 && (

                                        <div className="text-center my-2">

                                            <FaArrowDown
                                                color={
                                                    passo > indice
                                                        ? "#247650"
                                                        : "#adb5bd"
                                                }
                                            />

                                        </div>

                                    )}

                                </div>

                            );
                        })}

                    </Col>

                    <Col lg={5}>

                        <Card className="bg-light">

                            <Card.Body>

                                <h5 className="text-success">
                                    Monitor do pedido
                                </h5>

                                <hr />

                                <p>
                                    <strong>Método:</strong> GET
                                </p>

                                <p>
                                    <strong>Endpoint:</strong>
                                    {" "}{cenario.endpoint}
                                </p>

                                <p>
                                    <strong>Protocolo:</strong> HTTP
                                </p>

                                <p>
                                    <strong>Formato da resposta:</strong> JSON
                                </p>

                                <hr />

                                <p>
                                    <strong>Estado:</strong>
                                </p>

                                {passo < 0 ? (

                                    <Badge bg="secondary">
                                        A aguardar pedido
                                    </Badge>

                                ) : passo < 4 ? (

                                    <Badge bg="primary">
                                        A processar
                                    </Badge>

                                ) : (

                                    <Badge
                                        bg={
                                            cenario.codigo === 200
                                                ? "success"
                                                : cenario.codigo === 404
                                                    ? "warning"
                                                    : "danger"
                                        }
                                        text={
                                            cenario.codigo === 404
                                                ? "dark"
                                                : undefined
                                        }
                                    >
                                        HTTP {cenario.codigo}
                                        {" "}{cenario.estado}
                                    </Badge>

                                )}

                                <ProgressBar
                                    className="mt-4"
                                    variant="success"
                                    now={(passo + 1) / etapas.length * 100}
                                    label={`${passo + 1}/${etapas.length}`}
                                />

                                <div className="d-grid gap-2 mt-4">

                                    <Button
                                        variant="success"
                                        onClick={avancar}
                                        disabled={concluido}
                                    >

                                        {passo === -1 ? (

                                            <>
                                                <FaPlay className="me-2" />
                                                Enviar pedido
                                            </>

                                        ) : (

                                            <>
                                                <FaStepForward className="me-2" />
                                                Próxima etapa
                                            </>

                                        )}

                                    </Button>

                                    <Button
                                        variant="outline-secondary"
                                        onClick={reiniciar}
                                    >
                                        <FaRedo className="me-2" />
                                        Reiniciar
                                    </Button>

                                </div>

                            </Card.Body>

                        </Card>

                        {concluido && (

                            <Card className="mt-3">

                                <Card.Body>

                                    <h5 className="text-success">
                                        Resultado no frontend
                                    </h5>

                                    {cenario.codigo === 200 ? (

                                        <>

                                            <Alert variant="success">
                                                Produtos recebidos com sucesso.
                                            </Alert>

                                            <Table
                                                bordered
                                                striped
                                                responsive
                                                size="sm"
                                            >

                                                <thead className="table-success">
                                                    <tr>
                                                        <th>ID</th>
                                                        <th>Produto</th>
                                                        <th>Preço</th>
                                                    </tr>
                                                </thead>

                                                <tbody>

                                                    {produtos.map(produto => (

                                                        <tr key={produto.id}>

                                                            <td>{produto.id}</td>

                                                            <td>{produto.nome}</td>

                                                            <td>
                                                                {produto.preco.toLocaleString(
                                                                    "pt-PT",
                                                                    {
                                                                        style: "currency",
                                                                        currency: "EUR"
                                                                    }
                                                                )}
                                                            </td>

                                                        </tr>

                                                    ))}

                                                </tbody>

                                            </Table>

                                        </>

                                    ) : (

                                        <Alert
                                            variant={
                                                cenario.codigo === 404
                                                    ? "warning"
                                                    : "danger"
                                            }
                                        >
                                            {cenario.resposta.erro}
                                        </Alert>

                                    )}

                                </Card.Body>

                            </Card>

                        )}

                    </Col>

                </Row>

                <Alert variant="info" className="mt-4 mb-0">

                    <strong>Nota técnica:</strong> este simulador
                    representa didaticamente a comunicação entre
                    as diferentes camadas de uma aplicação.
                    Utiliza JavaScript e o hook useState do React.
                    Não estabelece ligações reais a servidores
                    nem executa pedidos HTTP ou consultas MySQL.

                </Alert>

            </Card.Body>

        </Card>

    );
}

export default SimuladorArquitetura;