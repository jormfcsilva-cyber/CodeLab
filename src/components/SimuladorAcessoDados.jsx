import { useState } from "react";

import {
    Card,
    Row,
    Col,
    Button,
    Alert,
    Form,
    Table,
    Badge,
    Nav
} from "react-bootstrap";

import {
    FaDatabase,
    FaPlug,
    FaCode,
    FaCopy,
    FaPlay,
    FaRedo,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";

import tecnologiasAcessoDados
    from "../data/tecnologiasAcessoDados";

const produtos = [
    { id: 1, nome: "Teclado", preco: 24.90 },
    { id: 2, nome: "Rato", preco: 14.90 },
    { id: 3, nome: "Monitor", preco: 149.90 },
    { id: 4, nome: "SSD 1 TB", preco: 79.90 },
    { id: 5, nome: "Webcam", preco: 39.90 }
];

function formatarEuros(valor) {
    return valor.toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });
}

function SimuladorAcessoDados() {

    const [linguagem, setLinguagem] = useState("python");

    const [servidor, setServidor] = useState(true);
    const [credenciais, setCredenciais] = useState(true);
    const [baseDados, setBaseDados] = useState(true);

    const [ligado, setLigado] = useState(false);
    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("info");

    const [resultados, setResultados] = useState(null);
    const [tipoCodigo, setTipoCodigo] = useState("ligacao");

    const [idProduto, setIdProduto] = useState("3");
    const [mensagemCopia, setMensagemCopia] = useState("");

    const tecnologia = tecnologiasAcessoDados.find(
        item => item.id === linguagem
    );

    const codigos = {
        ligacao: tecnologia.codigoLigacao,
        consulta: tecnologia.codigoConsulta,
        parametrizado: tecnologia.codigoParametrizado
    };

    function limparLigacao() {
        setLigado(false);
        setMensagem("");
        setResultados(null);
    }

    function selecionarLinguagem(id) {
        setLinguagem(id);
        setTipoCodigo("ligacao");
        setMensagemCopia("");
        limparLigacao();
    }

    function testarLigacao() {

        setResultados(null);
        setLigado(false);

        if (!servidor) {
            setMensagem(
                "Erro 2003 — Não foi possível estabelecer ligação ao servidor MySQL."
            );
            setTipoMensagem("danger");
            return;
        }

        if (!credenciais) {
            setMensagem(
                "Erro 1045 — Acesso negado. Verifica as credenciais."
            );
            setTipoMensagem("danger");
            return;
        }

        if (!baseDados) {
            setMensagem(
                "Erro 1049 — Base de dados desconhecida."
            );
            setTipoMensagem("danger");
            return;
        }

        setLigado(true);
        setMensagem(
            "Ligação estabelecida com sucesso através de " +
            tecnologia.conector + "!"
        );
        setTipoMensagem("success");
    }

    function executarConsulta() {

        if (!ligado) {
            return;
        }

        setResultados([...produtos]);
        setTipoCodigo("consulta");
        setMensagemCopia("");

        setMensagem("Consulta executada com sucesso.");
        setTipoMensagem("success");
    }

    function executarConsultaParametrizada() {

        if (!ligado) {
            return;
        }

        const id = Number(idProduto);

        if (
            idProduto.trim() === "" ||
            !Number.isSafeInteger(id) ||
            id <= 0
        ) {
            setResultados(null);
            setMensagem("Introduz um ID inteiro positivo.");
            setTipoMensagem("danger");
            return;
        }

        const encontrados = produtos.filter(
            produto => produto.id === id
        );

        setResultados(encontrados);
        setTipoCodigo("parametrizado");
        setMensagemCopia("");

        setMensagem(
            "Consulta parametrizada executada com ID = " + id
        );
        setTipoMensagem("success");
    }

    function fecharLigacao() {
        setLigado(false);
        setResultados(null);
        setMensagem("Ligação encerrada.");
        setTipoMensagem("info");
    }

    function reiniciar() {
        setLinguagem("python");
        setServidor(true);
        setCredenciais(true);
        setBaseDados(true);
        setTipoCodigo("ligacao");
        setIdProduto("3");
        setMensagemCopia("");
        limparLigacao();
    }

    async function copiarCodigo(texto) {
        try {
            await navigator.clipboard.writeText(texto);
            setMensagemCopia("Conteúdo copiado!");
        } catch {
            setMensagemCopia(
                "Não foi possível copiar automaticamente. Seleciona o texto manualmente."
            );
        }
    }

    return (
        <Card className="shadow-sm">
            <Card.Body>

                {/* Cabeçalho */}

                <div
                    className="text-white p-4 rounded mb-4"
                    style={{ backgroundColor: "#19543f" }}
                >
                    <h3>
                        <FaDatabase className="me-2" />
                        CodeLab — Data Connect
                    </h3>

                    <p className="mb-2">
                        Laboratório multilinguagem
                    </p>

                    <Badge bg="light" text="success">
                        Ambiente de ligação simulado
                    </Badge>
                </div>

                {/* Seleção da linguagem */}

                <Nav
                    variant="pills"
                    activeKey={linguagem}
                    className="flex-wrap gap-2 mb-4"
                    onSelect={selecionarLinguagem}
                >
                    {tecnologiasAcessoDados.map(item => (
                        <Nav.Item key={item.id}>
                            <Nav.Link
                                eventKey={item.id}
                                style={{
                                    backgroundColor:
                                        linguagem === item.id
                                            ? "#247650"
                                            : "#f1f5f2",
                                    color:
                                        linguagem === item.id
                                            ? "white"
                                            : "#247650"
                                }}
                            >
                                {item.linguagem}
                            </Nav.Link>
                        </Nav.Item>
                    ))}
                </Nav>

                <Row className="g-3">

                    {/* Coluna esquerda */}

                    <Col lg={7}>

                        <Card className="mb-3 bg-light">
                            <Card.Body>

                                <h5 className="text-success">
                                    <FaCode className="me-2" />
                                    {tecnologia.linguagem}
                                </h5>

                                <p>{tecnologia.descricao}</p>

                                <p className="mb-1">
                                    <strong>Conector: </strong>
                                    {tecnologia.conector}
                                </p>

                                <p className="mb-0">
                                    <strong>Ambiente: </strong>
                                    {tecnologia.ambiente}
                                </p>

                            </Card.Body>
                        </Card>

                        {/* Instalação */}

                        <Card className="mb-3">
                            <Card.Body>

                                <h6 className="text-success">
                                    Instalação
                                </h6>

                                <div className="d-flex
                                    justify-content-between
                                    align-items-center gap-2">

                                    <code className="text-break">
                                        {tecnologia.instalacao}
                                    </code>

                                    <Button
                                        variant="outline-success"
                                        size="sm"
                                        aria-label="Copiar instalação"
                                        onClick={() =>
                                            copiarCodigo(
                                                tecnologia.instalacao
                                            )
                                        }
                                    >
                                        <FaCopy />
                                    </Button>

                                </div>
                            </Card.Body>
                        </Card>

                        {/* Exemplos de código */}

                        <div className="d-flex flex-wrap gap-2 mb-3">

                            {[
                                ["ligacao", "Ligação"],
                                ["consulta", "Consulta SQL"],
                                ["parametrizado", "Consulta parametrizada"]
                            ].map(([id, titulo]) => (

                                <Button
                                    key={id}
                                    size="sm"
                                    variant={
                                        tipoCodigo === id
                                            ? "success"
                                            : "outline-success"
                                    }
                                    onClick={() => {
                                        setTipoCodigo(id);
                                        setMensagemCopia("");
                                    }}
                                >
                                    {titulo}
                                </Button>
                            ))}

                        </div>

                        <div className="bg-dark text-light rounded p-3">

                            <div className="d-flex
                                justify-content-between
                                align-items-center mb-3">

                                <span>
                                    <FaCode className="me-2" />
                                    {tecnologia.linguagem}
                                </span>

                                <Button
                                    variant="outline-light"
                                    size="sm"
                                    aria-label="Copiar código"
                                    onClick={() =>
                                        copiarCodigo(codigos[tipoCodigo])
                                    }
                                >
                                    <FaCopy />
                                </Button>

                            </div>

                            <pre
                                className="mb-0"
                                style={{
                                    minHeight: "280px",
                                    overflowX: "auto",
                                    fontSize: "0.85rem"
                                }}
                            >
                                <code>
                                    {codigos[tipoCodigo]}
                                </code>
                            </pre>

                        </div>

                        {mensagemCopia && (
                            <Alert variant="info" className="mt-2 py-2">
                                {mensagemCopia}
                            </Alert>
                        )}

                    </Col>

                    {/* Coluna direita */}

                    <Col lg={5}>

                        <Card className="bg-light mb-3">
                            <Card.Body>

                                <h5 className="text-success">
                                    <FaDatabase className="me-2" />
                                    Configuração do servidor
                                </h5>

                                <Table bordered size="sm" className="mt-3">
                                    <tbody>
                                        <tr>
                                            <th>Servidor</th>
                                            <td>localhost</td>
                                        </tr>
                                        <tr>
                                            <th>Porta</th>
                                            <td>3306</td>
                                        </tr>
                                        <tr>
                                            <th>Utilizador</th>
                                            <td>codelab_app</td>
                                        </tr>
                                        <tr>
                                            <th>Base de dados</th>
                                            <td>codelab_shop</td>
                                        </tr>
                                    </tbody>
                                </Table>

                                <h6>Condições da ligação</h6>

                                <Form.Check
                                    type="switch"
                                    id="servidor"
                                    label="Servidor MySQL em funcionamento"
                                    checked={servidor}
                                    className="mb-2"
                                    onChange={e => {
                                        setServidor(e.target.checked);
                                        limparLigacao();
                                    }}
                                />

                                <Form.Check
                                    type="switch"
                                    id="credenciais"
                                    label="Credenciais válidas"
                                    checked={credenciais}
                                    className="mb-2"
                                    onChange={e => {
                                        setCredenciais(e.target.checked);
                                        limparLigacao();
                                    }}
                                />

                                <Form.Check
                                    type="switch"
                                    id="baseDados"
                                    label="Base de dados existente"
                                    checked={baseDados}
                                    className="mb-3"
                                    onChange={e => {
                                        setBaseDados(e.target.checked);
                                        limparLigacao();
                                    }}
                                />

                                <Button
                                    variant="success"
                                    className="w-100"
                                    onClick={testarLigacao}
                                    disabled={ligado}
                                >
                                    <FaPlug className="me-2" />
                                    Testar ligação
                                </Button>

                                <div className="text-center mt-3">

                                    <Badge bg={
                                        ligado ? "success" : "secondary"
                                    }>
                                        {ligado
                                            ? <FaCheckCircle className="me-1" />
                                            : <FaTimesCircle className="me-1" />
                                        }

                                        {ligado
                                            ? "Ligação ativa"
                                            : "Sem ligação"
                                        }
                                    </Badge>

                                </div>

                            </Card.Body>
                        </Card>

                        {/* Consultas */}

                        <Card>
                            <Card.Body>

                                <h5 className="text-success">
                                    <FaPlay className="me-2" />
                                    Executar consultas
                                </h5>

                                <pre className="bg-dark text-light
                                    rounded p-2 mt-3">
                                    <code>
                                        {"SELECT id, nome, preco\nFROM Produtos;"}
                                    </code>
                                </pre>

                                <Button
                                    variant="outline-success"
                                    className="w-100 mb-3"
                                    disabled={!ligado}
                                    onClick={executarConsulta}
                                >
                                    Executar consulta
                                </Button>

                                <hr />

                                <h6>Consulta parametrizada</h6>

                                <Form.Group className="mb-3">
                                    <Form.Label>
                                        ID do produto
                                    </Form.Label>

                                    <Form.Control
                                        type="number"
                                        min="1"
                                        step="1"
                                        value={idProduto}
                                        onChange={e =>
                                            setIdProduto(e.target.value)
                                        }
                                    />
                                </Form.Group>

                                <Button
                                    variant="outline-success"
                                    className="w-100 mb-3"
                                    disabled={!ligado}
                                    onClick={
                                        executarConsultaParametrizada
                                    }
                                >
                                    Consultar produto por ID
                                </Button>

                                <Button
                                    variant="outline-danger"
                                    className="w-100"
                                    disabled={!ligado}
                                    onClick={fecharLigacao}
                                >
                                    Fechar ligação
                                </Button>

                            </Card.Body>
                        </Card>

                    </Col>

                </Row>

                {/* Mensagens */}

                {mensagem && (
                    <Alert
                        variant={tipoMensagem}
                        className="mt-3"
                    >
                        {mensagem}
                    </Alert>
                )}

                {/* Resultados das consultas */}

                {resultados !== null && (

                    <Card className="mt-3">
                        <Card.Body>

                            <h5 className="text-success">
                                <FaDatabase className="me-2" />
                                Resultados da consulta
                            </h5>

                            <Table
                                bordered
                                striped
                                hover
                                responsive
                                className="mt-3"
                            >
                                <thead className="table-success">
                                    <tr>
                                        <th>ID</th>
                                        <th>Produto</th>
                                        <th>Preço</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {resultados.map(produto => (
                                        <tr key={produto.id}>
                                            <td>{produto.id}</td>
                                            <td>{produto.nome}</td>
                                            <td>
                                                {formatarEuros(produto.preco)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>

                            {resultados.length === 0 && (
                                <Alert variant="warning">
                                    Não foram encontrados registos.
                                </Alert>
                            )}

                            <Badge bg="success">
                                {resultados.length} registo(s)
                            </Badge>

                        </Card.Body>
                    </Card>
                )}

                <Button
                    variant="outline-secondary"
                    className="mt-4"
                    onClick={reiniciar}
                >
                    <FaRedo className="me-2" />
                    Reiniciar laboratório
                </Button>

                <Alert variant="info" className="mt-4 mb-0">

                    <strong>Nota técnica: </strong>

                    Este laboratório simula a ligação a um servidor
                    MySQL e os resultados das consultas através de
                    JavaScript e React. Os exemplos de código
                    destinam-se à execução em ambientes reais,
                    com os respetivos conectores instalados.

                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorAcessoDados;