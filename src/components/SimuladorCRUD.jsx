
import { useState, useEffect, useRef } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Table,
    Alert,
    Badge,
    Spinner
} from "react-bootstrap";

import {
    FaDatabase,
    FaPlusCircle,
    FaSearch,
    FaEdit,
    FaTrash,
    FaRedo,
    FaBox,
    FaBoxes,
    FaEuroSign,
    FaCode,
    FaSave
} from "react-icons/fa";

import {
    criarBaseCRUD,
    consultarProdutos,
    inserirProduto,
    atualizarProduto,
    eliminarProduto,
    obterIndicadores
} from "../services/servicoCRUD";

import {
    operacoesCRUD,
    linguagensCRUD,
    gerarCodigoCRUD
} from "../data/operacoesCRUD";

const formularioInicial = {
    nome: "",
    preco: "",
    stock: ""
};

const sqlConsulta =
    "SELECT id, nome, preco, stock FROM Produtos ORDER BY id;";

function formatarEuros(valor) {
    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

function SimuladorCRUD() {
    const dbRef = useRef(null);

    const [versao, setVersao] = useState(0);
    const [carregando, setCarregando] = useState(true);

    const [produtos, setProdutos] = useState([]);

    const [indicadores, setIndicadores] = useState({
        produtos: 0,
        unidades: 0,
        valorStock: 0
    });

    const [formulario, setFormulario] =
        useState(formularioInicial);

    const [idEdicao, setIdEdicao] = useState(null);
    const [produtoEliminar, setProdutoEliminar] =
        useState(null);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] =
        useState("success");

    const [sql, setSql] = useState(sqlConsulta);
    const [parametros, setParametros] = useState([]);
    const [operacao, setOperacao] = useState("R");

    const [linguagem, setLinguagem] =
        useState("Node.js");

    // Inicializar a base de dados SQLite
    useEffect(() => {
        let ativo = true;
        let instancia = null;

        async function inicializar() {
            setCarregando(true);

            try {
                instancia = await criarBaseCRUD();

                if (!ativo) {
                    instancia.close();
                    instancia = null;
                    return;
                }

                dbRef.current = instancia;

                setProdutos(
                    consultarProdutos(instancia)
                );

                setIndicadores(
                    obterIndicadores(instancia)
                );
            } catch (erro) {
                if (ativo) {
                    setMensagem(erro.message);
                    setTipoMensagem("danger");
                }
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        }

        inicializar();

        return () => {
            ativo = false;

            if (instancia) {
                if (dbRef.current === instancia) {
                    dbRef.current = null;
                }

                instancia.close();
                instancia = null;
            }
        };
    }, [versao]);

    function atualizarVista() {
        setProdutos(
            consultarProdutos(dbRef.current)
        );

        setIndicadores(
            obterIndicadores(dbRef.current)
        );
    }

    function apresentarMensagem(texto, tipo = "success") {
        setMensagem(texto);
        setTipoMensagem(tipo);
    }

    function alterarCampo(evento) {
        const { name, value } = evento.target;

        setFormulario(anterior => ({
            ...anterior,
            [name]: value
        }));
    }

    function limparFormulario() {
        setFormulario(formularioInicial);
        setIdEdicao(null);
        setProdutoEliminar(null);
    }

    function apresentarOperacao(resultado, tipo) {
        setSql(resultado.sql);
        setParametros(resultado.parametros);
        setOperacao(tipo);

        apresentarMensagem(resultado.mensagem);
    }

    // CREATE e UPDATE
    function guardarProduto(evento) {
        evento.preventDefault();

        if (!dbRef.current || produtoEliminar) {
            return;
        }

        try {
            const dados = {
                ...formulario,
                preco: formulario.preco.replace(",", ".")
            };

            if (idEdicao === null) {
                const resultado = inserirProduto(
                    dbRef.current,
                    dados
                );

                apresentarOperacao(resultado, "C");
            } else {
                const resultado = atualizarProduto(
                    dbRef.current,
                    idEdicao,
                    dados
                );

                apresentarOperacao(resultado, "U");
            }

            atualizarVista();
            limparFormulario();

        } catch (erro) {
            apresentarMensagem(erro.message, "danger");
        }
    }

    // READ
    function consultar() {
        if (!dbRef.current) return;

        try {
            atualizarVista();

            setSql(sqlConsulta);
            setParametros([]);
            setOperacao("R");

            apresentarMensagem(
                "Consulta efetuada com sucesso."
            );
        } catch (erro) {
            apresentarMensagem(erro.message, "danger");
        }
    }

    // Preparar UPDATE
    function editar(produto) {
        setProdutoEliminar(null);
        setIdEdicao(produto.id);

        setFormulario({
            nome: produto.nome,
            preco: String(produto.preco),
            stock: String(produto.stock)
        });

        setMensagem("");
    }

    // DELETE
    function confirmarEliminacao() {
        if (!dbRef.current || !produtoEliminar) {
            return;
        }

        try {
            const resultado = eliminarProduto(
                dbRef.current,
                produtoEliminar.id
            );

            apresentarOperacao(resultado, "D");

            atualizarVista();
            limparFormulario();

        } catch (erro) {
            apresentarMensagem(erro.message, "danger");
        }
    }

    function reiniciar() {
        limparFormulario();

        setMensagem("");
        setSql(sqlConsulta);
        setParametros([]);
        setOperacao("R");

        setCarregando(true);
        setVersao(anterior => anterior + 1);
    }

    const operacaoAtual = operacoesCRUD.find(
        item => item.id === operacao
    );

    const pronto = !carregando && dbRef.current !== null;

    return (
        <Card className="shadow-sm">
            <Card.Body>

                {/* Cabeçalho */}
                <div
                    className="text-white rounded p-4 mb-4"
                    style={{ backgroundColor: "#19543f" }}
                >
                    <h2>
                        <FaDatabase /> CodeLab — CRUD Lab
                    </h2>

                    <p className="mb-2">
                        Da interface gráfica ao acesso aos dados
                    </p>

                    <Badge bg="light" text="success">
                        SQLite — Base de dados real em memória
                    </Badge>
                </div>

                {/* Operações CRUD */}
                <Row className="g-3 mb-4">
                    {operacoesCRUD.map(item => (
                        <Col
                            key={item.id}
                            xs={6}
                            lg={3}
                        >
                            <Card
                                className={`h-100 ${operacao === item.id
                                        ? `border-${item.cor}`
                                        : ""
                                    }`}
                            >
                                <Card.Body>
                                    <h2
                                        className={`text-${item.cor}`}
                                    >
                                        {item.id}
                                    </h2>

                                    <h5>{item.nome}</h5>

                                    <p className="small text-muted">
                                        {item.descricao}
                                    </p>

                                    <Badge bg={item.cor}>
                                        {item.comando}
                                    </Badge>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                {carregando && (
                    <Alert variant="info">
                        <Spinner
                            animation="border"
                            size="sm"
                            className="me-2"
                        />
                        A inicializar a base de dados...
                    </Alert>
                )}

                {/* Indicadores */}
                <h4 className="text-success">
                    Indicadores de gestão
                </h4>

                <Row className="g-3 mb-4">
                    {[
                        {
                            titulo: "Produtos",
                            valor: indicadores.produtos,
                            icone: FaBox
                        },
                        {
                            titulo: "Unidades em stock",
                            valor: indicadores.unidades,
                            icone: FaBoxes
                        },
                        {
                            titulo: "Valor do stock",
                            valor: formatarEuros(
                                indicadores.valorStock
                            ),
                            icone: FaEuroSign
                        }
                    ].map(item => (
                        <Col key={item.titulo} md={4}>
                            <Card className="text-center shadow-sm h-100">
                                <Card.Body>
                                    <item.icone
                                        size={28}
                                        color="#247650"
                                    />

                                    <p className="text-muted mt-2 mb-1">
                                        {item.titulo}
                                    </p>

                                    <h3 className="text-success">
                                        {item.valor}
                                    </h3>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>

                <Row className="g-3 mb-4">

                    {/* Catálogo */}
                    <Col lg={7}>
                        <Card className="h-100">
                            <Card.Body>

                                <h4 className="text-success">
                                    <FaBox /> Catálogo de produtos
                                </h4>

                                <Button
                                    variant="outline-primary"
                                    size="sm"
                                    className="mb-3"
                                    onClick={consultar}
                                    disabled={!pronto}
                                >
                                    <FaSearch /> Consultar
                                </Button>

                                <Table
                                    striped
                                    bordered
                                    hover
                                    responsive
                                    size="sm"
                                >
                                    <thead className="table-success">
                                        <tr>
                                            <th>ID</th>
                                            <th>Produto</th>
                                            <th>Preço</th>
                                            <th>Stock</th>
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

                                                <td>
                                                    <div className="d-flex gap-1">
                                                        <Button
                                                            size="sm"
                                                            variant="outline-warning"
                                                            title="Editar produto"
                                                            aria-label={`Editar ${produto.nome}`}
                                                            disabled={!pronto}
                                                            onClick={() =>
                                                                editar(produto)
                                                            }
                                                        >
                                                            <FaEdit />
                                                        </Button>

                                                        <Button
                                                            size="sm"
                                                            variant="outline-danger"
                                                            title="Eliminar produto"
                                                            aria-label={`Eliminar ${produto.nome}`}
                                                            disabled={!pronto}
                                                            onClick={() =>
                                                                setProdutoEliminar(
                                                                    produto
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
                                                    colSpan={5}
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
                    </Col>

                    {/* Formulário */}
                    <Col lg={5}>
                        <Card className="h-100 bg-light">
                            <Card.Body>

                                <h4 className="text-success">
                                    {idEdicao === null
                                        ? <FaPlusCircle />
                                        : <FaEdit />
                                    }

                                    {" "}

                                    {idEdicao === null
                                        ? "Novo produto"
                                        : `Editar produto — ID ${idEdicao}`
                                    }
                                </h4>

                                <Form
                                    onSubmit={guardarProduto}
                                    noValidate
                                >
                                    <Form.Group className="mb-3">
                                        <Form.Label>
                                            Nome do produto
                                        </Form.Label>

                                        <Form.Control
                                            name="nome"
                                            value={formulario.nome}
                                            onChange={alterarCampo}
                                            placeholder="Ex.: Impressora"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>
                                            Preço (€)
                                        </Form.Label>

                                        <Form.Control
                                            name="preco"
                                            inputMode="decimal"
                                            value={formulario.preco}
                                            onChange={alterarCampo}
                                            placeholder="99,90"
                                        />
                                    </Form.Group>

                                    <Form.Group className="mb-3">
                                        <Form.Label>
                                            Stock
                                        </Form.Label>

                                        <Form.Control
                                            type="number"
                                            name="stock"
                                            min="0"
                                            step="1"
                                            value={formulario.stock}
                                            onChange={alterarCampo}
                                            placeholder="10"
                                        />
                                    </Form.Group>

                                    <div className="d-grid gap-2">
                                        <Button
                                            type="submit"
                                            variant="success"
                                            disabled={
                                                !pronto ||
                                                produtoEliminar !== null
                                            }
                                        >
                                            <FaSave />{" "}

                                            {idEdicao === null
                                                ? "Inserir produto"
                                                : "Guardar alterações"
                                            }
                                        </Button>

                                        <Button
                                            type="button"
                                            variant="outline-secondary"
                                            onClick={limparFormulario}
                                        >
                                            Limpar formulário
                                        </Button>
                                    </div>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                {/* Confirmação de eliminação */}
                {produtoEliminar && (
                    <Alert variant="warning">
                        <h5>Confirmar eliminação</h5>

                        <p>
                            Pretendes eliminar o produto{" "}
                            <strong>
                                {produtoEliminar.nome}
                            </strong>?
                        </p>

                        <Button
                            variant="danger"
                            className="me-2"
                            onClick={confirmarEliminacao}
                            disabled={!pronto}
                        >
                            <FaTrash /> Confirmar
                        </Button>

                        <Button
                            variant="outline-secondary"
                            onClick={() =>
                                setProdutoEliminar(null)
                            }
                        >
                            Cancelar
                        </Button>
                    </Alert>
                )}

                {mensagem && (
                    <Alert variant={tipoMensagem}>
                        {mensagem}
                    </Alert>
                )}

                {/* SQL executado */}
                <Card className="mb-4">
                    <Card.Body>
                        <h4 className="text-success">
                            <FaCode /> Instrução SQL executada
                        </h4>

                        <Badge
                            bg={operacaoAtual.cor}
                            className="mb-3"
                        >
                            {operacaoAtual.nome.toUpperCase()}
                            {" — "}
                            {operacaoAtual.comando}
                        </Badge>

                        <pre className="bg-dark text-light p-3 rounded">
                            <code>{sql}</code>
                        </pre>

                        <h6>Parâmetros enviados</h6>

                        <pre className="bg-light border p-3 rounded">
                            <code>
                                {JSON.stringify(
                                    parametros,
                                    null,
                                    2
                                )}
                            </code>
                        </pre>

                        <Alert variant="info" className="mb-0">
                            Os valores são enviados separadamente
                            da instrução SQL, através de parâmetros.
                            Esta técnica ajuda a prevenir ataques
                            de SQL Injection.
                        </Alert>
                    </Card.Body>
                </Card>

                {/* Laboratório multilinguagem */}
                <Card className="mb-4">
                    <Card.Body>

                        <h4 className="text-success">
                            <FaCode /> Implementação multilinguagem
                        </h4>

                        <p>
                            Observa como a operação selecionada
                            pode ser implementada noutras linguagens.
                        </p>

                        <div className="d-flex flex-wrap gap-2 mb-3">
                            {linguagensCRUD.map(item => (
                                <Button
                                    key={item}
                                    variant={
                                        linguagem === item
                                            ? "success"
                                            : "outline-success"
                                    }
                                    onClick={() =>
                                        setLinguagem(item)
                                    }
                                >
                                    {item}
                                </Button>
                            ))}
                        </div>

                        <h5>{linguagem}</h5>

                        <pre className="bg-dark text-light p-3 rounded">
                            <code>
                                {gerarCodigoCRUD(
                                    linguagem,
                                    sql,
                                    parametros,
                                    operacao
                                )}
                            </code>
                        </pre>

                        <small className="text-muted">
                            Exemplos destinados a MySQL/MariaDB.
                            Pressupõem uma ligação aberta, os
                            parâmetros definidos e as importações
                            necessárias. Não são executados neste
                            laboratório.
                        </small>
                    </Card.Body>
                </Card>

                <Button
                    variant="outline-danger"
                    onClick={reiniciar}
                    disabled={carregando}
                    className="mb-3"
                >
                    <FaRedo /> Reiniciar laboratório
                </Button>

                <Alert variant="info" className="mb-0">
                    <strong>Nota técnica:</strong> as operações
                    CRUD são executadas realmente pelo SQLite,
                    através da biblioteca sql.js. Os dados são
                    mantidos em memória e não são guardados
                    permanentemente.
                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorCRUD;
