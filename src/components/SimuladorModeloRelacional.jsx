
import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Table,
    Form,
    Button,
    Alert,
    Badge
} from "react-bootstrap";

import {
    FaUsers,
    FaBox,
    FaShoppingCart,
    FaTable,
    FaDatabase,
    FaKey,
    FaLink,
    FaShieldAlt,
    FaPlay,
    FaRedo
} from "react-icons/fa";

import {
    clientes,
    produtos,
    encomendas,
    linhasEncomenda
} from "../data/codeLabShop";

// Formatação monetária
function formatarEuros(valor) {
    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

// Componente auxiliar para os indicadores
function Indicador({ icone: Icone, titulo, valor }) {
    return (
        <Card className="h-100 text-center shadow-sm">
            <Card.Body>
                <Icone size={32} color="#247650" />
                <h3 className="text-success mt-2">
                    {valor}
                </h3>
                <div>{titulo}</div>
            </Card.Body>
        </Card>
    );
}

// Componente auxiliar para as chaves
function Chave({ tipo }) {
    return (
        <Badge
            bg={tipo === "PK" ? "success" : "primary"}
            className="me-1"
        >
            {tipo}
        </Badge>
    );
}

function SimuladorModeloRelacional() {

    const [listaEncomendas, setListaEncomendas] =
        useState(() => [...encomendas]);

    const [encomendaSelecionada, setEncomendaSelecionada] =
        useState(101);

    const [clienteInsercao, setClienteInsercao] =
        useState("1");

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] =
        useState("success");

    // Identificar a encomenda selecionada
    const encomendaAtual = listaEncomendas.find(
        e => e.id_encomenda === encomendaSelecionada
    );

    // Identificar o cliente associado
    const clienteAtual = clientes.find(
        c => c.id_cliente === encomendaAtual?.id_cliente
    );

    // Identificar as linhas da encomenda
    const linhasAtuais = linhasEncomenda.filter(
        l => l.id_encomenda === encomendaSelecionada
    );

    // Identificar os produtos associados
    const produtosRelacionados = linhasAtuais.map(
        l => l.id_produto
    );

    // Calcular o total da encomenda
    const total = linhasAtuais.reduce(
        (soma, linha) =>
            soma + linha.quantidade * linha.preco_unitario,
        0
    );

    // Determinar a próxima chave primária
    const proximoId =
        Math.max(...listaEncomendas.map(
            e => e.id_encomenda
        )) + 1;

    const dataAtual = new Date().toLocaleDateString("sv-SE");

    // Experiência de integridade referencial
    function inserirEncomenda() {

        const idCliente = Number(clienteInsercao);

        const clienteExiste = clientes.some(
            c => c.id_cliente === idCliente
        );

        if (!clienteExiste) {
            setTipoMensagem("danger");

            setMensagem(
                `Inserção rejeitada: o cliente ${idCliente} ` +
                "não existe na tabela Clientes. " +
                "Violação da integridade referencial."
            );

            return;
        }

        const novaEncomenda = {
            id_encomenda: proximoId,
            id_cliente: idCliente,
            data: dataAtual,
            estado: "Pendente"
        };

        setListaEncomendas(
            anteriores => [...anteriores, novaEncomenda]
        );

        setEncomendaSelecionada(
            novaEncomenda.id_encomenda
        );

        setTipoMensagem("success");

        setMensagem(
            `Encomenda ${novaEncomenda.id_encomenda} ` +
            "inserida com sucesso. " +
            "A integridade referencial foi respeitada."
        );
    }

    // Repor os dados iniciais
    function reiniciar() {
        setListaEncomendas([...encomendas]);
        setEncomendaSelecionada(101);
        setClienteInsercao("1");
        setMensagem("");
        setTipoMensagem("success");
    }

    return (
        <div>

            {/* Cabeçalho */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h4 className="text-success">
                        <FaDatabase className="me-2" />
                        CodeLab Shop — Modelo relacional
                    </h4>

                    <p>
                        Explora os relacionamentos entre as
                        tabelas através das chaves primárias
                        e estrangeiras.
                    </p>

                    <Row className="g-3">

                        <Col xs={6} lg={3}>
                            <Indicador
                                icone={FaUsers}
                                titulo="Clientes"
                                valor={clientes.length}
                            />
                        </Col>

                        <Col xs={6} lg={3}>
                            <Indicador
                                icone={FaBox}
                                titulo="Produtos"
                                valor={produtos.length}
                            />
                        </Col>

                        <Col xs={6} lg={3}>
                            <Indicador
                                icone={FaShoppingCart}
                                titulo="Encomendas"
                                valor={listaEncomendas.length}
                            />
                        </Col>

                        <Col xs={6} lg={3}>
                            <Indicador
                                icone={FaTable}
                                titulo="Linhas de encomenda"
                                valor={linhasEncomenda.length}
                            />
                        </Col>

                    </Row>

                </Card.Body>
            </Card>

            {/* Seleção da encomenda */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h5 className="text-success">
                        <FaLink className="me-2" />
                        Explorar relacionamentos
                    </h5>

                    <Form.Group className="mb-3">

                        <Form.Label>
                            Seleciona uma encomenda
                        </Form.Label>

                        <Form.Select
                            value={encomendaSelecionada}
                            onChange={e =>
                                setEncomendaSelecionada(
                                    Number(e.target.value)
                                )
                            }
                        >
                            {listaEncomendas.map(e => (
                                <option
                                    key={e.id_encomenda}
                                    value={e.id_encomenda}
                                >
                                    Encomenda n.º {e.id_encomenda}
                                    {" — "}
                                    {e.estado}
                                </option>
                            ))}
                        </Form.Select>

                    </Form.Group>

                    <Alert variant="success" className="mb-2">
                        Os registos destacados a verde estão
                        relacionados com a encomenda selecionada.
                    </Alert>

                    <div className="d-flex flex-wrap gap-3">

                        <span>
                            <Chave tipo="PK" />
                            Chave primária
                        </span>

                        <span>
                            <Chave tipo="FK" />
                            Chave estrangeira
                        </span>

                        <span>
                            <Chave tipo="PK" />
                            <Chave tipo="FK" />
                            Ambas as funções
                        </span>

                    </div>

                </Card.Body>
            </Card>

            {/* Tabela Clientes */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h5 className="text-success">
                        <FaUsers className="me-2" />
                        Tabela: Clientes
                    </h5>

                    <Table bordered hover responsive className="mb-0">

                        <thead className="table-success">
                            <tr>
                                <th>
                                    <Chave tipo="PK" />
                                    id_cliente
                                </th>
                                <th>nome</th>
                                <th>email</th>
                                <th>telefone</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.map(c => (
                                <tr
                                    key={c.id_cliente}
                                    className={
                                        c.id_cliente ===
                                            clienteAtual?.id_cliente
                                            ? "table-success"
                                            : ""
                                    }
                                >
                                    <td>{c.id_cliente}</td>
                                    <td>{c.nome}</td>
                                    <td>{c.email}</td>
                                    <td>{c.telefone}</td>
                                </tr>
                            ))}
                        </tbody>

                    </Table>

                </Card.Body>
            </Card>

            {/* Tabela Encomendas */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h5 className="text-success">
                        <FaShoppingCart className="me-2" />
                        Tabela: Encomendas
                    </h5>

                    <Table bordered hover responsive className="mb-0">

                        <thead className="table-success">
                            <tr>
                                <th>
                                    <Chave tipo="PK" />
                                    id_encomenda
                                </th>
                                <th>
                                    <Chave tipo="FK" />
                                    id_cliente
                                </th>
                                <th>data</th>
                                <th>estado</th>
                            </tr>
                        </thead>

                        <tbody>
                            {listaEncomendas.map(e => (
                                <tr
                                    key={e.id_encomenda}
                                    className={
                                        e.id_encomenda ===
                                            encomendaSelecionada
                                            ? "table-success"
                                            : ""
                                    }
                                >
                                    <td>{e.id_encomenda}</td>
                                    <td>{e.id_cliente}</td>
                                    <td>{e.data}</td>
                                    <td>{e.estado}</td>
                                </tr>
                            ))}
                        </tbody>

                    </Table>

                </Card.Body>
            </Card>

            {/* Tabela LinhasEncomenda */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h5 className="text-success">
                        <FaTable className="me-2" />
                        Tabela: LinhasEncomenda
                    </h5>

                    <Table bordered hover responsive>

                        <thead className="table-success">
                            <tr>
                                <th>
                                    <Chave tipo="PK" />
                                    <Chave tipo="FK" />
                                    id_encomenda
                                </th>
                                <th>
                                    <Chave tipo="PK" />
                                    <Chave tipo="FK" />
                                    id_produto
                                </th>
                                <th>quantidade</th>
                                <th>preco_unitario</th>
                            </tr>
                        </thead>

                        <tbody>
                            {linhasEncomenda.map(l => (
                                <tr
                                    key={
                                        `${l.id_encomenda}-${l.id_produto}`
                                    }
                                    className={
                                        l.id_encomenda ===
                                            encomendaSelecionada
                                            ? "table-success"
                                            : ""
                                    }
                                >
                                    <td>{l.id_encomenda}</td>
                                    <td>{l.id_produto}</td>
                                    <td>{l.quantidade}</td>
                                    <td>
                                        {formatarEuros(
                                            l.preco_unitario
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </Table>

                    <Alert variant="info" className="mb-0">

                        <FaKey className="me-2" />

                        <strong>Chave primária composta:</strong>
                        {" "}
                        id_encomenda + id_produto.
                        A combinação dos dois atributos
                        identifica univocamente cada registo.

                    </Alert>

                </Card.Body>
            </Card>

            {/* Tabela Produtos */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h5 className="text-success">
                        <FaBox className="me-2" />
                        Tabela: Produtos
                    </h5>

                    <Table bordered hover responsive className="mb-0">

                        <thead className="table-success">
                            <tr>
                                <th>
                                    <Chave tipo="PK" />
                                    id_produto
                                </th>
                                <th>designacao</th>
                                <th>preco</th>
                                <th>stock</th>
                            </tr>
                        </thead>

                        <tbody>
                            {produtos.map(p => (
                                <tr
                                    key={p.id_produto}
                                    className={
                                        produtosRelacionados.includes(
                                            p.id_produto
                                        )
                                            ? "table-success"
                                            : ""
                                    }
                                >
                                    <td>{p.id_produto}</td>
                                    <td>{p.designacao}</td>
                                    <td>
                                        {formatarEuros(p.preco)}
                                    </td>
                                    <td>{p.stock}</td>
                                </tr>
                            ))}
                        </tbody>

                    </Table>

                </Card.Body>
            </Card>

            {/* Resultado da consulta */}
            <Card className="shadow-sm mb-4">
                <Card.Header className="bg-success text-white">
                    Resultado da consulta relacional
                </Card.Header>

                <Card.Body>

                    <Row className="g-3 mb-3">

                        <Col md={4}>
                            <div className="text-muted">
                                Encomenda
                            </div>
                            <h5>
                                N.º {encomendaSelecionada}
                            </h5>
                        </Col>

                        <Col md={4}>
                            <div className="text-muted">
                                Cliente
                            </div>
                            <h5>{clienteAtual?.nome}</h5>
                        </Col>

                        <Col md={4}>
                            <div className="text-muted">
                                Estado
                            </div>
                            <h5>{encomendaAtual?.estado}</h5>
                        </Col>

                    </Row>

                    {linhasAtuais.length === 0 ? (

                        <Alert variant="warning">
                            Esta encomenda ainda não possui
                            produtos associados.
                        </Alert>

                    ) : (

                        <Table bordered responsive>

                            <thead className="table-success">
                                <tr>
                                    <th>Produto</th>
                                    <th>Quantidade</th>
                                    <th>Preço unitário</th>
                                    <th>Subtotal</th>
                                </tr>
                            </thead>

                            <tbody>
                                {linhasAtuais.map(l => {

                                    const produto = produtos.find(
                                        p => p.id_produto ===
                                            l.id_produto
                                    );

                                    return (
                                        <tr key={l.id_produto}>
                                            <td>
                                                {produto?.designacao}
                                            </td>
                                            <td>{l.quantidade}</td>
                                            <td>
                                                {formatarEuros(
                                                    l.preco_unitario
                                                )}
                                            </td>
                                            <td>
                                                {formatarEuros(
                                                    l.quantidade *
                                                    l.preco_unitario
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>

                        </Table>

                    )}

                    <div className="bg-light border rounded p-3 text-end">

                        <span className="text-muted">
                            Total da encomenda
                        </span>

                        <h3 className="text-success mb-0">
                            {formatarEuros(total)}
                        </h3>

                    </div>

                    <Alert variant="info" className="mt-3 mb-0">
                        Esta consulta combina dados de várias
                        tabelas. Em SQL, poderemos obter um
                        resultado semelhante através de
                        operações JOIN.
                    </Alert>

                </Card.Body>
            </Card>

            {/* Integridade referencial */}
            <Card className="shadow-sm mb-4">
                <Card.Body>

                    <h4 className="text-success">
                        <FaShieldAlt className="me-2" />
                        Experimentar a integridade referencial
                    </h4>

                    <p>
                        Tenta inserir uma encomenda associada
                        a um cliente existente ou inexistente.
                    </p>

                    <Row className="g-3 mb-3">

                        <Col md={4}>
                            <Form.Group>
                                <Form.Label>
                                    id_encomenda (PK)
                                </Form.Label>

                                <Form.Control
                                    value={proximoId}
                                    readOnly
                                />
                            </Form.Group>
                        </Col>

                        <Col md={8}>
                            <Form.Group>
                                <Form.Label>
                                    id_cliente (FK)
                                </Form.Label>

                                <Form.Select
                                    value={clienteInsercao}
                                    onChange={e => {
                                        setClienteInsercao(
                                            e.target.value
                                        );
                                        setMensagem("");
                                    }}
                                >
                                    {clientes.map(c => (
                                        <option
                                            key={c.id_cliente}
                                            value={c.id_cliente}
                                        >
                                            {c.id_cliente}
                                            {" — "}
                                            {c.nome}
                                        </option>
                                    ))}

                                    <option value="99">
                                        99 — Cliente inexistente
                                    </option>

                                </Form.Select>
                            </Form.Group>
                        </Col>

                    </Row>

                    <h6>Instrução SQL correspondente</h6>

                    <pre className="bg-dark text-light p-3 rounded">
                        <code>{`INSERT INTO Encomendas
    (id_encomenda, id_cliente, data, estado)
VALUES
    (${proximoId}, ${clienteInsercao}, '${dataAtual}', 'Pendente');`}</code>
                    </pre>

                    <Button
                        variant="success"
                        onClick={inserirEncomenda}
                        className="mb-3"
                    >
                        <FaPlay className="me-2" />
                        Executar inserção simulada
                    </Button>

                    {mensagem && (
                        <Alert variant={tipoMensagem}>
                            {mensagem}
                        </Alert>
                    )}

                    <Alert variant="warning" className="mb-0">

                        <strong>Regra de integridade referencial:</strong>

                        <p className="mb-0 mt-2">
                            Uma chave estrangeira não nula
                            deve corresponder a uma chave
                            existente na tabela referenciada.
                        </p>

                    </Alert>

                </Card.Body>
            </Card>

            {/* Reinicialização */}
            <Button
                variant="outline-success"
                onClick={reiniciar}
                className="mb-3"
            >
                <FaRedo className="me-2" />
                Reiniciar simulador
            </Button>

            <Alert variant="info" className="mb-0">

                <strong>Nota técnica:</strong>
                {" "}
                Este simulador utiliza arrays de objetos
                JavaScript e o hook useState do React.
                As instruções SQL são representações didáticas.
                Não existe ligação a um SGBD real e os dados
                não são guardados permanentemente.

            </Alert>

        </div>
    );
}

export default SimuladorModeloRelacional;
