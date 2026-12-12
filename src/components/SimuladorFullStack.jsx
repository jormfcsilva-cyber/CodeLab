import { useEffect, useRef, useState } from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Form,
    Alert,
    Badge,
    Table,
    Spinner
} from "react-bootstrap";

import {
    FaLayerGroup,
    FaDatabase,
    FaPlay,
    FaRedo,
    FaArrowDown,
    FaCheckCircle,
    FaTimesCircle,
    FaHistory,
    FaEdit,
    FaTrash
} from "react-icons/fa";

import {
    operacoesFullStack,
    etapasFullStack,
    formularioInicial
} from "../data/aplicacaoFullStack";

import {
    criarBDFullStack,
    listarProdutosFullStack,
    executarPedidoFullStack
} from "../services/servicoFullStack";


const formatarEuros = valor =>
    Number(valor).toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });


function BlocoCodigo({ children }) {
    return (
        <pre
            className="bg-dark text-light p-3 rounded mb-2"
            style={{
                maxHeight: "350px",
                overflow: "auto"
            }}
        >
            <code>{children}</code>
        </pre>
    );
}


function SimuladorFullStack() {

    const dbRef = useRef(null);
    const sequenciaRef = useRef(0);

    const [geracao, setGeracao] = useState(0);
    const [pronto, setPronto] = useState(false);
    const [erroBD, setErroBD] = useState("");

    const [metodo, setMetodo] = useState("GET");

    const [formulario, setFormulario] = useState({
        ...formularioInicial
    });

    const [produtos, setProdutos] = useState([]);
    const [resultado, setResultado] = useState(null);
    const [historico, setHistorico] = useState([]);


    // Inicializar a base de dados

    useEffect(() => {
        let ativo = true;
        let baseDados = null;

        async function inicializar() {
            try {
                baseDados = await criarBDFullStack();

                if (!ativo) {
                    baseDados.close();
                    baseDados = null;
                    return;
                }

                const dados =
                    listarProdutosFullStack(baseDados);

                dbRef.current = baseDados;

                setProdutos(dados);
                setPronto(true);

            } catch {
                if (baseDados) {
                    baseDados.close();
                    baseDados = null;
                }

                if (ativo) {
                    dbRef.current = null;

                    setErroBD(
                        "Não foi possível inicializar a base de dados."
                    );

                    setPronto(false);
                }
            }
        }

        inicializar();

        return () => {
            ativo = false;

            if (baseDados) {
                if (dbRef.current === baseDados) {
                    dbRef.current = null;
                }

                baseDados.close();
                baseDados = null;
            }
        };

    }, [geracao]);


    // Atualizar os campos do formulário

    function alterarCampo(campo, valor) {
        setFormulario(anterior => ({
            ...anterior,
            [campo]: valor
        }));

        setResultado(null);
    }


    // Selecionar operação HTTP

    function selecionarMetodo(novoMetodo) {
        setMetodo(novoMetodo);
        setResultado(null);
    }


    // Selecionar produto na tabela

    function selecionarProduto(produto, novoMetodo) {
        setFormulario({
            id: String(produto.id),
            nome: produto.nome,
            preco: produto.preco.toFixed(2),
            stock: String(produto.stock)
        });

        setMetodo(novoMetodo);
        setResultado(null);
    }


    // Executar pedido à API simulada

    function executarOperacao() {

        if (!dbRef.current) {
            return;
        }

        if (metodo === "DELETE") {
            const confirmar = window.confirm(
                `Pretendes eliminar o produto com ID ${formulario.id}?`
            );

            if (!confirmar) {
                return;
            }
        }

        const resposta = executarPedidoFullStack(
            dbRef.current,
            metodo,
            formulario
        );

        setResultado(resposta);

        setProdutos(
            listarProdutosFullStack(dbRef.current)
        );

        const registo = {
            id: ++sequenciaRef.current,
            hora: new Date().toLocaleTimeString("pt-PT"),
            metodo: resposta.pedido.metodo,
            endpoint: resposta.pedido.endpoint,
            codigo: resposta.resposta.codigo,
            estado: resposta.resposta.estado,
            duracao: resposta.duracao
        };

        setHistorico(anterior => [
            registo,
            ...anterior
        ]);
    }


    // Reiniciar o laboratório

    function reiniciar() {
        setPronto(false);
        setErroBD("");

        setMetodo("GET");

        setFormulario({
            ...formularioInicial
        });

        setResultado(null);
        setHistorico([]);
        setProdutos([]);

        sequenciaRef.current = 0;

        setGeracao(valor => valor + 1);
    }


    // Estatísticas

    const totalStock = produtos.reduce(
        (total, produto) => total + produto.stock,
        0
    );

    const valorStock = produtos.reduce(
        (total, produto) =>
            total + produto.preco * produto.stock,
        0
    );

    const pedidosSucesso = historico.filter(
        item => item.codigo >= 200 && item.codigo < 300
    ).length;

    const pedidosErro =
        historico.length - pedidosSucesso;


    // Endpoint selecionado

    const endpoint =
        metodo === "PUT" || metodo === "DELETE"
            ? `/api/produtos/${formulario.id}`
            : "/api/produtos";


    // Estado visual de cada etapa

    function estadoEtapa(id) {
        if (!resultado) {
            return "secondary";
        }

        if (id === "backend") {
            return resultado.sucesso
                ? "success"
                : "danger";
        }

        if (id === "sql") {
            return resultado.baseDados.executado
                ? "success"
                : "secondary";
        }

        if (id === "resposta") {
            return resultado.sucesso
                ? "success"
                : "danger";
        }

        return "success";
    }


    // Conteúdo das etapas do fluxo Full Stack

    function apresentarEtapa(id) {

        if (id === "frontend") {
            return (
                <>
                    <p className="mb-2">
                        Operação selecionada pelo utilizador:
                    </p>

                    <Badge bg="success">
                        {metodo}
                    </Badge>

                    <span className="ms-2">
                        {endpoint}
                    </span>
                </>
            );
        }

        if (!resultado) {
            return (
                <p className="text-muted mb-0">
                    A aguardar execução do pedido.
                </p>
            );
        }

        switch (id) {

            case "pedido":
                return (
                    <>
                        <BlocoCodigo>
                            {`${resultado.pedido.metodo} ${resultado.pedido.endpoint}`}
                        </BlocoCodigo>

                        <BlocoCodigo>
                            {resultado.pedido.corpo === null
                                ? "Sem corpo de pedido."
                                : JSON.stringify(
                                    resultado.pedido.corpo,
                                    null,
                                    2
                                )}
                        </BlocoCodigo>
                    </>
                );

            case "backend":
                return (
                    <Alert
                        variant={
                            resultado.sucesso
                                ? "success"
                                : "danger"
                        }
                        className="mb-0"
                    >
                        {resultado.backend.mensagem}
                    </Alert>
                );

            case "sql":
                return (
                    <>
                        {resultado.baseDados.sql ? (
                            <>
                                <BlocoCodigo>
                                    {resultado.baseDados.sql}
                                </BlocoCodigo>

                                <h6>Parâmetros SQL</h6>

                                <BlocoCodigo>
                                    {JSON.stringify(
                                        resultado.baseDados.parametros,
                                        null,
                                        2
                                    )}
                                </BlocoCodigo>
                            </>
                        ) : (
                            <Alert
                                variant="warning"
                                className="mb-0"
                            >
                                Nenhuma instrução SQL foi
                                executada.
                            </Alert>
                        )}

                        {resultado.baseDados.executado && (
                            <p className="text-success mb-0">
                                <FaCheckCircle />{" "}
                                Instrução executada em SQLite.
                            </p>
                        )}
                    </>
                );

            case "resposta":
                return (
                    <>
                        <Badge
                            bg={
                                resultado.sucesso
                                    ? "success"
                                    : "danger"
                            }
                            className="mb-3"
                        >
                            {resultado.resposta.codigo}
                            {" "}
                            {resultado.resposta.estado}
                        </Badge>

                        <BlocoCodigo>
                            {resultado.resposta.corpo === null
                                ? "Sem corpo de resposta."
                                : JSON.stringify(
                                    resultado.resposta.corpo,
                                    null,
                                    2
                                )}
                        </BlocoCodigo>
                    </>
                );

            case "interface":
                return (
                    <Alert
                        variant={
                            resultado.sucesso
                                ? "success"
                                : "warning"
                        }
                        className="mb-0"
                    >
                        {resultado.sucesso
                            ? "Interface gráfica atualizada."
                            : "Pedido rejeitado. Consulta a resposta HTTP."}

                        <div className="mt-2">
                            Produtos existentes:{" "}
                            <strong>{produtos.length}</strong>
                        </div>
                    </Alert>
                );

            default:
                return null;
        }
    }


    return (
        <Card className="shadow-sm mb-4">
            <Card.Body>

                {/* Cabeçalho */}

                <div
                    className="text-white rounded p-4 mb-4"
                    style={{ backgroundColor: "#18543e" }}
                >
                    <h3>
                        <FaLayerGroup />{" "}
                        CodeLab — Full Stack Lab
                    </h3>

                    <p className="mb-2">
                        Da interface gráfica à base de dados
                    </p>

                    <Badge bg="light" text="success">
                        <FaDatabase />{" "}
                        SQLite real — REST API simulada
                    </Badge>
                </div>


                {/* Estado de inicialização */}

                {erroBD ? (
                    <Alert variant="danger">
                        {erroBD}

                        <div className="mt-2">
                            <Button
                                variant="outline-danger"
                                onClick={reiniciar}
                            >
                                Tentar novamente
                            </Button>
                        </div>
                    </Alert>
                ) : !pronto ? (
                    <div className="text-center py-4">
                        <Spinner
                            animation="border"
                            variant="success"
                        />

                        <p className="mt-2">
                            A inicializar o Full Stack Lab...
                        </p>
                    </div>
                ) : (
                    <>

                        {/* Painel de estatísticas */}

                        <Row className="g-3 mb-4">

                            {[
                                {
                                    titulo: "Produtos",
                                    valor: produtos.length,
                                    cor: "success"
                                },
                                {
                                    titulo: "Unidades em stock",
                                    valor: totalStock,
                                    cor: "primary"
                                },
                                {
                                    titulo: "Valor do stock",
                                    valor: formatarEuros(valorStock),
                                    cor: "success"
                                },
                                {
                                    titulo: "Pedidos HTTP",
                                    valor: historico.length,
                                    cor: "secondary"
                                }
                            ].map(item => (
                                <Col
                                    xs={6}
                                    lg={3}
                                    key={item.titulo}
                                >
                                    <Card className="h-100 bg-light">
                                        <Card.Body className="text-center">

                                            <div className="text-muted">
                                                {item.titulo}
                                            </div>

                                            <h3 className={`text-${item.cor} mt-2 mb-0`}>
                                                {item.valor}
                                            </h3>

                                        </Card.Body>
                                    </Card>
                                </Col>
                            ))}

                        </Row>


                        {/* Seleção da operação */}

                        <h5 className="text-success">
                            Selecionar operação CRUD
                        </h5>

                        <Row className="g-3 mb-4">

                            {operacoesFullStack.map(item => {
                                const Icone = item.icone;

                                return (
                                    <Col
                                        xs={6}
                                        lg={3}
                                        key={item.metodo}
                                    >
                                        <Button
                                            variant={
                                                metodo === item.metodo
                                                    ? item.cor
                                                    : `outline-${item.cor}`
                                            }
                                            className="w-100 h-100 py-3"
                                            onClick={() =>
                                                selecionarMetodo(
                                                    item.metodo
                                                )
                                            }
                                        >
                                            <Icone size={25} />

                                            <div className="mt-2">
                                                <strong>
                                                    {item.metodo}
                                                </strong>
                                            </div>

                                            <div>
                                                {item.titulo}
                                            </div>
                                        </Button>
                                    </Col>
                                );
                            })}

                        </Row>


                        {/* Formulário */}

                        <Card className="mb-4">
                            <Card.Body>

                                <h5 className="text-success">
                                    Frontend — Formulário React
                                </h5>

                                <div className="bg-light rounded p-3 mb-3">
                                    <Badge bg="dark">
                                        {metodo}
                                    </Badge>

                                    <code className="ms-2">
                                        {endpoint}
                                    </code>
                                </div>

                                {metodo === "GET" && (
                                    <Alert variant="info">
                                        Esta operação consulta
                                        todos os produtos.
                                    </Alert>
                                )}

                                {(metodo === "PUT" ||
                                    metodo === "DELETE") && (
                                        <Form.Group className="mb-3">

                                            <Form.Label>
                                                ID do produto
                                            </Form.Label>

                                            <Form.Control
                                                value={formulario.id}
                                                onChange={e =>
                                                    alterarCampo(
                                                        "id",
                                                        e.target.value
                                                    )
                                                }
                                            />

                                        </Form.Group>
                                    )}

                                {(metodo === "POST" ||
                                    metodo === "PUT") && (
                                        <>
                                            <Form.Group className="mb-3">

                                                <Form.Label>
                                                    Nome do produto
                                                </Form.Label>

                                                <Form.Control
                                                    value={formulario.nome}
                                                    onChange={e =>
                                                        alterarCampo(
                                                            "nome",
                                                            e.target.value
                                                        )
                                                    }
                                                />

                                            </Form.Group>

                                            <Row className="g-3 mb-3">

                                                <Col md={6}>

                                                    <Form.Label>
                                                        Preço (€)
                                                    </Form.Label>

                                                    <Form.Control
                                                        value={formulario.preco}
                                                        onChange={e =>
                                                            alterarCampo(
                                                                "preco",
                                                                e.target.value
                                                            )
                                                        }
                                                    />

                                                </Col>

                                                <Col md={6}>

                                                    <Form.Label>
                                                        Stock
                                                    </Form.Label>

                                                    <Form.Control
                                                        value={formulario.stock}
                                                        onChange={e =>
                                                            alterarCampo(
                                                                "stock",
                                                                e.target.value
                                                            )
                                                        }
                                                    />

                                                </Col>

                                            </Row>
                                        </>
                                    )}

                                {metodo === "DELETE" && (
                                    <Alert variant="warning">
                                        O produto selecionado será
                                        eliminado da base de dados
                                        do laboratório após confirmação.
                                    </Alert>
                                )}

                                <Button
                                    variant={
                                        metodo === "DELETE"
                                            ? "danger"
                                            : "success"
                                    }
                                    onClick={executarOperacao}
                                >
                                    <FaPlay />{" "}
                                    Executar pedido {metodo}
                                </Button>

                                {resultado && (
                                    <Alert
                                        className="mt-3 mb-0"
                                        variant={
                                            resultado.sucesso
                                                ? "success"
                                                : "danger"
                                        }
                                    >
                                        {resultado.sucesso
                                            ? <FaCheckCircle />
                                            : <FaTimesCircle />}
                                        {" "}

                                        <strong>
                                            {resultado.resposta.codigo}
                                            {" "}
                                            {resultado.resposta.estado}
                                        </strong>

                                        <div>
                                            {resultado.backend.mensagem}
                                        </div>
                                    </Alert>
                                )}

                            </Card.Body>
                        </Card>


                        {/* Catálogo de produtos */}

                        <Card className="mb-4">
                            <Card.Body>

                                <h5 className="text-success">
                                    <FaDatabase />{" "}
                                    CodeLab Shop — Produtos
                                </h5>

                                <Table
                                    striped
                                    bordered
                                    hover
                                    responsive
                                    className="align-middle"
                                >

                                    <thead className="table-success">
                                        <tr>
                                            <th>ID</th>
                                            <th>Produto</th>
                                            <th>Preço</th>
                                            <th>Stock</th>
                                            <th>Valor do stock</th>
                                            <th>Ações</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {produtos.map(produto => (
                                            <tr key={produto.id}>

                                                <td>{produto.id}</td>

                                                <td>{produto.nome}</td>

                                                <td>
                                                    {formatarEuros(
                                                        produto.preco
                                                    )}
                                                </td>

                                                <td>{produto.stock}</td>

                                                <td>
                                                    {formatarEuros(
                                                        produto.preco *
                                                        produto.stock
                                                    )}
                                                </td>

                                                <td>
                                                    <div className="d-flex gap-2">

                                                        <Button
                                                            size="sm"
                                                            variant="outline-primary"
                                                            title="Editar"
                                                            onClick={() =>
                                                                selecionarProduto(
                                                                    produto,
                                                                    "PUT"
                                                                )
                                                            }
                                                        >
                                                            <FaEdit />
                                                        </Button>

                                                        <Button
                                                            size="sm"
                                                            variant="outline-danger"
                                                            title="Eliminar"
                                                            onClick={() =>
                                                                selecionarProduto(
                                                                    produto,
                                                                    "DELETE"
                                                                )
                                                            }
                                                        >
                                                            <FaTrash />
                                                        </Button>

                                                    </div>
                                                </td>

                                            </tr>
                                        ))}

                                        {produtos.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={6}
                                                    className="text-center"
                                                >
                                                    Não existem produtos.
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>

                                </Table>

                            </Card.Body>
                        </Card>


                        {/* Visualizador Full Stack */}

                        <Card className="mb-4">
                            <Card.Body>

                                <h4 className="text-success mb-3">
                                    <FaLayerGroup />{" "}
                                    Visualizador do fluxo Full Stack
                                </h4>

                                <p>
                                    Acompanha o percurso do pedido
                                    através das diferentes camadas
                                    da aplicação.
                                </p>

                                {etapasFullStack.map((etapa, indice) => {
                                    const Icone = etapa.icone;
                                    const cor = estadoEtapa(etapa.id);

                                    return (
                                        <div key={etapa.id}>

                                            {indice > 0 && (
                                                <div className="text-center py-2">
                                                    <FaArrowDown
                                                        size={24}
                                                        className={
                                                            resultado
                                                                ? "text-success"
                                                                : "text-secondary"
                                                        }
                                                    />
                                                </div>
                                            )}

                                            <Card className={`border-${cor}`}>

                                                <Card.Body>

                                                    <div className="d-flex justify-content-between align-items-center gap-2">

                                                        <h5 className={`text-${cor}`}>
                                                            <Icone />{" "}
                                                            {indice + 1}.{" "}
                                                            {etapa.titulo}
                                                        </h5>

                                                        {resultado &&
                                                            cor === "success" && (
                                                                <FaCheckCircle
                                                                    className="text-success"
                                                                />
                                                            )}

                                                        {resultado &&
                                                            cor === "danger" && (
                                                                <FaTimesCircle
                                                                    className="text-danger"
                                                                />
                                                            )}

                                                    </div>

                                                    <p className="text-muted">
                                                        {etapa.descricao}
                                                    </p>

                                                    {apresentarEtapa(
                                                        etapa.id
                                                    )}

                                                </Card.Body>

                                            </Card>

                                        </div>
                                    );
                                })}

                            </Card.Body>
                        </Card>


                        {/* Histórico de pedidos */}

                        <Card className="mb-4">
                            <Card.Body>

                                <h5 className="text-success">
                                    <FaHistory />{" "}
                                    Histórico de pedidos HTTP
                                </h5>

                                <div className="d-flex flex-wrap gap-2 my-3">

                                    <Badge bg="success">
                                        {pedidosSucesso} bem-sucedidos
                                    </Badge>

                                    <Badge bg="danger">
                                        {pedidosErro} rejeitados
                                    </Badge>

                                </div>

                                <Table
                                    bordered
                                    striped
                                    responsive
                                    size="sm"
                                >

                                    <thead className="table-success">
                                        <tr>
                                            <th>Hora</th>
                                            <th>Método</th>
                                            <th>Endpoint</th>
                                            <th>Resposta</th>
                                            <th>Duração local</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {historico.map(item => (
                                            <tr key={item.id}>

                                                <td>{item.hora}</td>

                                                <td>
                                                    <Badge bg="dark">
                                                        {item.metodo}
                                                    </Badge>
                                                </td>

                                                <td>
                                                    <code>
                                                        {item.endpoint}
                                                    </code>
                                                </td>

                                                <td>
                                                    <Badge
                                                        bg={
                                                            item.codigo < 300
                                                                ? "success"
                                                                : "danger"
                                                        }
                                                    >
                                                        {item.codigo}
                                                        {" "}
                                                        {item.estado}
                                                    </Badge>
                                                </td>

                                                <td>
                                                    {item.duracao} ms
                                                </td>

                                            </tr>
                                        ))}

                                        {historico.length === 0 && (
                                            <tr>
                                                <td
                                                    colSpan={5}
                                                    className="text-center"
                                                >
                                                    Ainda não existem pedidos.
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>

                                </Table>

                                <Button
                                    variant="outline-secondary"
                                    disabled={historico.length === 0}
                                    onClick={() => setHistorico([])}
                                >
                                    Limpar histórico
                                </Button>

                            </Card.Body>
                        </Card>


                        {/* Reiniciar */}

                        <Button
                            variant="outline-danger"
                            onClick={reiniciar}
                        >
                            <FaRedo /> Reiniciar laboratório
                        </Button>

                    </>
                )}

                <Alert variant="info" className="mt-4 mb-0">

                    <strong>Nota técnica:</strong>{" "}

                    este laboratório utiliza React e SQL real
                    através do SQLite. A REST API e o backend
                    são representados por funções JavaScript
                    executadas no navegador.

                    Não são efetuados pedidos HTTP reais.

                    Os dados permanecem em memória durante
                    a utilização do laboratório.

                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorFullStack;