
import { useState, useEffect, useRef } from "react";

import {
    Card,
    Row,
    Col,
    Table,
    Form,
    Button,
    Alert,
    Badge,
    Spinner
} from "react-bootstrap";

import {
    FaShoppingCart,
    FaDatabase,
    FaUsers,
    FaBox,
    FaBoxes,
    FaEuroSign,
    FaWallet,
    FaHistory,
    FaCode,
    FaRedo
} from "react-icons/fa";

import {
    criarLoja,
    obterClientes,
    obterProdutos,
    obterEncomendas,
    obterIndicadores,
    registarEncomenda
} from "../services/lojaSQL";


// Formatar valores monetários

function formatarEuros(valor) {

    return Number(valor).toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });

}


// Componente reutilizável de indicadores

function Indicador({ icone: Icone, titulo, valor }) {

    return (

        <Card className="h-100 shadow-sm text-center">

            <Card.Body>

                <Icone
                    size={28}
                    color="#247650"
                />

                <div className="text-muted mt-2">
                    {titulo}
                </div>

                <h3 className="text-success mt-2 mb-0">
                    {valor}
                </h3>

            </Card.Body>

        </Card>

    );

}


// Componente principal

function SimuladorCodeLabShop() {

    const dbRef = useRef(null);

    const [clientes, setClientes] = useState([]);
    const [produtos, setProdutos] = useState([]);
    const [encomendas, setEncomendas] = useState([]);
    const [indicadores, setIndicadores] = useState(null);

    const [clienteId, setClienteId] = useState("1");
    const [produtoId, setProdutoId] = useState("1");
    const [quantidade, setQuantidade] = useState("2");

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("success");

    const [sqlExecutado, setSqlExecutado] = useState("");

    const [aCarregar, setACarregar] = useState(true);
    const [versaoBD, setVersaoBD] = useState(0);


    // Atualizar os dados apresentados na interface

    function atualizarDados(db) {

        setClientes(obterClientes(db));
        setProdutos(obterProdutos(db));
        setEncomendas(obterEncomendas(db));
        setIndicadores(obterIndicadores(db));

    }


    // Inicializar a base de dados SQLite

    useEffect(() => {

        let cancelado = false;
        let baseDados = null;

        async function inicializar() {

            setACarregar(true);

            try {

                baseDados = await criarLoja();

                if (cancelado) {

                    baseDados.close();
                    return;

                }

                dbRef.current = baseDados;

                atualizarDados(baseDados);

                setACarregar(false);

            } catch (erro) {

                if (!cancelado) {

                    setMensagem(
                        "Erro ao inicializar a loja: " +
                        erro.message
                    );

                    setTipoMensagem("danger");
                    setACarregar(false);

                }

            }

        }

        inicializar();


        // Libertar os recursos ao sair da página

        return () => {

            cancelado = true;

            if (dbRef.current === baseDados && baseDados) {

                baseDados.close();
                dbRef.current = null;

            }

        };

    }, [versaoBD]);


    // Identificar o produto selecionado

    const produtoSelecionado = produtos.find(
        produto => produto.id === Number(produtoId)
    );

    const quantidadeNumerica = Number(quantidade);

    const quantidadeValida =
        Number.isSafeInteger(quantidadeNumerica) &&
        quantidadeNumerica > 0;

    const totalEncomenda =
        produtoSelecionado && quantidadeValida
            ? produtoSelecionado.preco * quantidadeNumerica
            : 0;


    // Registar uma nova encomenda

    function executarEncomenda(evento) {

        evento.preventDefault();

        if (!dbRef.current) {

            setMensagem("Base de dados indisponível.");
            setTipoMensagem("danger");

            return;

        }

        const resultado = registarEncomenda(
            dbRef.current,
            clienteId,
            produtoId,
            quantidade
        );

        setTipoMensagem(
            resultado.sucesso ? "success" : "danger"
        );

        if (resultado.sucesso) {

            setMensagem(
                `Encomenda n.º ${resultado.encomendaId} ` +
                `registada com sucesso. Total: ` +
                formatarEuros(resultado.total)
            );

            setSqlExecutado(
                `BEGIN TRANSACTION;

-- Criar a encomenda
INSERT INTO Encomendas (cliente_id)
VALUES (${Number(clienteId)});

-- Criar o detalhe da encomenda
INSERT INTO DetalhesEncomenda (
    encomenda_id,
    produto_id,
    quantidade,
    preco_unitario
)
VALUES (
    ${resultado.encomendaId},
    ${Number(produtoId)},
    ${quantidadeNumerica},
    ${produtoSelecionado.preco}
);

-- Atualizar o stock
UPDATE Produtos
SET stock = stock - ${quantidadeNumerica}
WHERE id = ${Number(produtoId)}
  AND stock >= ${quantidadeNumerica};

COMMIT;`
            );

        } else {

            setMensagem(resultado.mensagem);

            setSqlExecutado(
                `-- Operação rejeitada:
-- ${resultado.mensagem}

-- Nenhuma encomenda foi confirmada.
-- O stock mantém-se inalterado.`
            );

        }

        atualizarDados(dbRef.current);

    }


    // Reiniciar a base de dados

    function reiniciarLoja() {

        setACarregar(true);

        setClientes([]);
        setProdutos([]);
        setEncomendas([]);
        setIndicadores(null);

        setClienteId("1");
        setProdutoId("1");
        setQuantidade("2");

        setMensagem("");
        setSqlExecutado("");

        setVersaoBD(anterior => anterior + 1);

    }


    // Apresentar informação durante o carregamento

    if (aCarregar) {

        return (

            <Card className="shadow-sm mb-4">

                <Card.Body className="text-center py-5">

                    <Spinner
                        animation="border"
                        variant="success"
                    />

                    <p className="mt-3 mb-0">
                        A inicializar o CodeLab Shop...
                    </p>

                </Card.Body>

            </Card>

        );

    }


    // Tratar erros de inicialização

    if (!indicadores) {

        return (

            <Alert variant="danger">

                {mensagem || "Não foi possível iniciar a loja."}

                <div className="mt-3">

                    <Button
                        variant="outline-danger"
                        onClick={reiniciarLoja}
                    >
                        Tentar novamente
                    </Button>

                </div>

            </Alert>

        );

    }


    // Interface gráfica

    return (

        <Card className="shadow-sm mb-4">

            <Card.Body>

                {/* Cabeçalho */}

                <div
                    className="rounded p-4 mb-4 text-white"
                    style={{ backgroundColor: "#18543e" }}
                >

                    <h2>

                        <FaShoppingCart className="me-2" />

                        CodeLab Shop

                    </h2>

                    <p className="mb-2">
                        Laboratório de gestão comercial
                    </p>

                    <Badge bg="light" text="success">

                        <FaDatabase className="me-1" />

                        SQLite — Base de dados real em memória

                    </Badge>

                </div>


                {/* Indicadores de gestão */}

                <h4 className="text-success mb-3">
                    Indicadores de gestão
                </h4>

                <Row className="g-3 mb-4">

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaUsers}
                            titulo="Clientes"
                            valor={indicadores.total_clientes}
                        />

                    </Col>

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaBox}
                            titulo="Produtos"
                            valor={indicadores.total_produtos}
                        />

                    </Col>

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaShoppingCart}
                            titulo="Encomendas"
                            valor={indicadores.total_encomendas}
                        />

                    </Col>

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaEuroSign}
                            titulo="Total de vendas"
                            valor={formatarEuros(
                                indicadores.total_vendas
                            )}
                        />

                    </Col>

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaBoxes}
                            titulo="Unidades em stock"
                            valor={indicadores.total_stock}
                        />

                    </Col>

                    <Col xs={6} md={4}>

                        <Indicador
                            icone={FaWallet}
                            titulo="Valor do stock"
                            valor={formatarEuros(
                                indicadores.valor_stock
                            )}
                        />

                    </Col>

                </Row>


                {/* Catálogo e formulário */}

                <Row className="g-3 mb-4">

                    <Col lg={7}>

                        <Card className="h-100">

                            <Card.Body>

                                <h4 className="text-success mb-3">

                                    <FaBox className="me-2" />

                                    Catálogo de produtos

                                </h4>

                                <Table
                                    bordered
                                    striped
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
                                        </tr>

                                    </thead>

                                    <tbody>

                                        {produtos.map(produto => (

                                            <tr key={produto.id}>

                                                <td>
                                                    {produto.id}
                                                </td>

                                                <td>
                                                    {produto.nome}
                                                </td>

                                                <td>
                                                    {formatarEuros(
                                                        produto.preco
                                                    )}
                                                </td>

                                                <td>

                                                    <Badge
                                                        bg={
                                                            produto.stock === 0
                                                                ? "danger"
                                                                : produto.stock <= 5
                                                                    ? "warning"
                                                                    : "success"
                                                        }
                                                        text={
                                                            produto.stock > 0 &&
                                                                produto.stock <= 5
                                                                ? "dark"
                                                                : "light"
                                                        }
                                                    >

                                                        {produto.stock}

                                                    </Badge>

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </Table>

                                <small className="text-muted">

                                    Os valores de stock são atualizados
                                    após cada encomenda.

                                </small>

                            </Card.Body>

                        </Card>

                    </Col>


                    <Col lg={5}>

                        <Card className="h-100 bg-light">

                            <Card.Body>

                                <h4 className="text-success mb-3">

                                    <FaShoppingCart className="me-2" />

                                    Nova encomenda

                                </h4>

                                <Form
                                    onSubmit={executarEncomenda}
                                    noValidate
                                >

                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Cliente
                                        </Form.Label>

                                        <Form.Select
                                            value={clienteId}
                                            onChange={e =>
                                                setClienteId(e.target.value)
                                            }
                                        >

                                            {clientes.map(cliente => (

                                                <option
                                                    key={cliente.id}
                                                    value={cliente.id}
                                                >
                                                    {cliente.nome}
                                                </option>

                                            ))}

                                        </Form.Select>

                                    </Form.Group>


                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Produto
                                        </Form.Label>

                                        <Form.Select
                                            value={produtoId}
                                            onChange={e =>
                                                setProdutoId(e.target.value)
                                            }
                                        >

                                            {produtos.map(produto => (

                                                <option
                                                    key={produto.id}
                                                    value={produto.id}
                                                >

                                                    {produto.nome} —
                                                    {" "}
                                                    {formatarEuros(
                                                        produto.preco
                                                    )}

                                                </option>

                                            ))}

                                        </Form.Select>

                                    </Form.Group>


                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Quantidade
                                        </Form.Label>

                                        <Form.Control
                                            type="number"
                                            min="1"
                                            step="1"
                                            value={quantidade}
                                            onChange={e =>
                                                setQuantidade(e.target.value)
                                            }
                                        />

                                        <Form.Text>

                                            Stock disponível:
                                            {" "}
                                            {produtoSelecionado?.stock ?? 0}

                                        </Form.Text>

                                    </Form.Group>


                                    <div className="border rounded bg-white p-3 mb-3">

                                        <small className="text-muted">
                                            Total da encomenda
                                        </small>

                                        <h3 className="text-success mb-0">

                                            {formatarEuros(
                                                totalEncomenda
                                            )}

                                        </h3>

                                    </div>


                                    <Button
                                        type="submit"
                                        variant="success"
                                        className="w-100"
                                    >

                                        <FaShoppingCart className="me-2" />

                                        Registar encomenda

                                    </Button>

                                </Form>

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


                {/* Feedback das operações */}

                {mensagem && (

                    <Alert variant={tipoMensagem}>

                        {mensagem}

                    </Alert>

                )}


                {/* Histórico de encomendas */}

                <Card className="mb-4">

                    <Card.Body>

                        <h4 className="text-success mb-3">

                            <FaHistory className="me-2" />

                            Histórico de encomendas

                        </h4>

                        {encomendas.length === 0 ? (

                            <Alert variant="secondary" className="mb-0">

                                Ainda não existem encomendas registadas.

                            </Alert>

                        ) : (

                            <Table
                                bordered
                                striped
                                hover
                                responsive
                                className="align-middle"
                            >

                                <thead className="table-success">

                                    <tr>
                                        <th>ID</th>
                                        <th>Data</th>
                                        <th>Cliente</th>
                                        <th>Produto</th>
                                        <th>Qtd.</th>
                                        <th>Preço unitário</th>
                                        <th>Total</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {encomendas.map(encomenda => (

                                        <tr key={encomenda.id}>

                                            <td>{encomenda.id}</td>

                                            <td>{encomenda.data}</td>

                                            <td>{encomenda.cliente}</td>

                                            <td>{encomenda.produto}</td>

                                            <td>{encomenda.quantidade}</td>

                                            <td>

                                                {formatarEuros(
                                                    encomenda.preco_unitario
                                                )}

                                            </td>

                                            <td className="fw-bold text-success">

                                                {formatarEuros(
                                                    encomenda.total
                                                )}

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </Table>

                        )}

                    </Card.Body>

                </Card>


                {/* Representação das instruções SQL */}

                <Card className="mb-4">

                    <Card.Body>

                        <h4 className="text-success mb-3">

                            <FaCode className="me-2" />

                            Da interface gráfica ao SQL

                        </h4>

                        <p>

                            As operações realizadas através da interface
                            gráfica são traduzidas em instruções SQL.

                        </p>

                        <pre className="bg-dark text-light p-3 rounded">

                            <code>

                                {sqlExecutado ||
                                    `-- Regista uma encomenda para observar
-- as instruções SQL correspondentes.`}

                            </code>

                        </pre>

                        <Alert variant="info" className="mb-0">

                            <strong>Nota técnica:</strong>
                            {" "}
                            O código apresentado constitui uma
                            representação didática das operações.
                            O serviço lojaSQL.js utiliza consultas
                            parametrizadas, validações e transações.

                        </Alert>

                    </Card.Body>

                </Card>


                {/* Reiniciar o laboratório */}

                <Button
                    variant="outline-danger"
                    onClick={reiniciarLoja}
                >

                    <FaRedo className="me-2" />

                    Reiniciar base de dados

                </Button>

                <Alert variant="warning" className="mt-3 mb-0">

                    <strong>Atenção:</strong>
                    {" "}
                    A base de dados funciona em memória.
                    As alterações são perdidas ao reiniciar
                    o laboratório ou ao sair desta página.

                </Alert>

            </Card.Body>

        </Card>

    );

}

export default SimuladorCodeLabShop;
