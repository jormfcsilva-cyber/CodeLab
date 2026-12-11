import { useState, useEffect, useRef } from "react";

import {
    Card,
    Row,
    Col,
    Form,
    Button,
    Alert,
    Table,
    Badge,
    Spinner
} from "react-bootstrap";

import {
    FaDatabase,
    FaPlay,
    FaRedo,
    FaTable,
    FaKey,
    FaCode,
    FaTrash
} from "react-icons/fa";

import exemplosDDL from "../data/sqlDDL";

import {
    criarBaseDados,
    executarSQL,
    listarTabelas,
    obterEstruturaTabela,
    obterChavesEstrangeiras,
    fecharBaseDados
} from "../services/motorSQL";


// Componente reutilizável para apresentar resultados
function TabelaResultados({ resultado }) {
    if (!resultado || resultado.columns.length === 0) {
        return null;
    }

    return (
        <Table bordered striped hover responsive size="sm">
            <thead className="table-success">
                <tr>
                    {resultado.columns.map((coluna, i) => (
                        <th key={i}>{coluna}</th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {resultado.values.map((linha, i) => (
                    <tr key={i}>
                        {linha.map((valor, j) => (
                            <td key={j}>
                                {valor === null
                                    ? "NULL"
                                    : String(valor)}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </Table>
    );
}


function SimuladorSQLDDL() {

    const dbRef = useRef(null);

    const [pronto, setPronto] = useState(false);
    const [exemplo, setExemplo] = useState("1");
    const [sql, setSql] = useState(exemplosDDL[0].sql);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState("success");

    const [tabelas, setTabelas] = useState([]);
    const [tabelaSelecionada, setTabelaSelecionada] = useState("");

    const [estrutura, setEstrutura] = useState(null);
    const [chavesEstrangeiras, setChavesEstrangeiras] = useState(null);
    const [restricoesUnique, setRestricoesUnique] = useState(null);

    const [resultados, setResultados] = useState([]);


    // Inicializar a base de dados
    useEffect(() => {

        let ativo = true;

        async function iniciar() {
            try {
                const db = await criarBaseDados();

                if (!ativo) {
                    fecharBaseDados(db);
                    return;
                }

                dbRef.current = db;

                setPronto(true);
                setMensagem("Motor SQLite inicializado.");
                setTipoMensagem("success");

            } catch (erro) {
                if (ativo) {
                    setMensagem(
                        "Erro ao inicializar SQLite: " + erro.message
                    );
                    setTipoMensagem("danger");
                }
            }
        }

        iniciar();

        return () => {
            ativo = false;

            if (dbRef.current) {
                fecharBaseDados(dbRef.current);
                dbRef.current = null;
            }
        };

    }, []);


    // Selecionar um exemplo SQL
    function selecionarExemplo(evento) {

        const id = evento.target.value;

        setExemplo(id);

        const selecionado = exemplosDDL.find(
            item => String(item.id) === id
        );

        if (selecionado) {
            setSql(selecionado.sql);
        }
    }


    // Consultar a estrutura de uma tabela
    function consultarTabela(nome) {

        setTabelaSelecionada(nome);

        if (!nome || !dbRef.current) {
            setEstrutura(null);
            setChavesEstrangeiras(null);
            setRestricoesUnique(null);
            return;
        }

        const db = dbRef.current;

        setEstrutura(
            obterEstruturaTabela(db, nome)
        );

        setChavesEstrangeiras(
            obterChavesEstrangeiras(db, nome)
        );

        const nomeSeguro = nome.replace(/"/g, '""');

        const indices = db.exec(`
            PRAGMA index_list("${nomeSeguro}");
        `);

        if (indices.length > 0) {
            const indiceUnique =
                indices[0].columns.indexOf("unique");

            setRestricoesUnique({
                columns: indices[0].columns,
                values: indices[0].values.filter(
                    linha => linha[indiceUnique] === 1
                )
            });
        } else {
            setRestricoesUnique(null);
        }
    }


    // Atualizar as tabelas existentes
    function atualizarTabelas() {

        const lista = listarTabelas(dbRef.current);

        setTabelas(lista);

        const selecionada = lista.includes(tabelaSelecionada)
            ? tabelaSelecionada
            : lista[0] || "";

        consultarTabela(selecionada);
    }


    // Executar o código SQL
    function executar() {

        const resposta = executarSQL(
            dbRef.current,
            sql
        );

        setMensagem(resposta.mensagem);

        setTipoMensagem(
            resposta.sucesso ? "success" : "danger"
        );

        setResultados(resposta.resultados);

        // Atualizar mesmo quando ocorre um erro,
        // pois instruções anteriores podem ter sido executadas.
        atualizarTabelas();
    }


    // Reiniciar a base de dados
    async function reiniciar() {

        setPronto(false);

        try {
            const novaBD = await criarBaseDados();

            fecharBaseDados(dbRef.current);

            dbRef.current = novaBD;

            setTabelas([]);
            setTabelaSelecionada("");
            setEstrutura(null);
            setChavesEstrangeiras(null);
            setRestricoesUnique(null);
            setResultados([]);

            setExemplo("1");
            setSql(exemplosDDL[0].sql);

            setMensagem("Base de dados reiniciada com sucesso.");
            setTipoMensagem("success");

        } catch (erro) {
            setMensagem(erro.message);
            setTipoMensagem("danger");

        } finally {
            setPronto(Boolean(dbRef.current));
        }
    }


    const exemploAtual = exemplosDDL.find(
        item => String(item.id) === exemplo
    );


    return (

        <Card className="shadow-sm">

            <Card.Body>

                <h4 className="text-success mb-3">
                    <FaDatabase /> Laboratório SQL — DDL
                </h4>

                <Alert variant="info">
                    Escreve e executa instruções SQL reais.
                    Observa as alterações na estrutura da base de dados.
                </Alert>

                {!pronto && tipoMensagem !== "danger" && (
                    <div className="text-center my-3">
                        <Spinner
                            animation="border"
                            variant="success"
                            size="sm"
                        />
                        {" "}A inicializar o motor SQLite...
                    </div>
                )}

                <Row className="g-3">

                    {/* Editor SQL */}
                    <Col lg={7}>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                Selecionar exemplo SQL
                            </Form.Label>

                            <Form.Select
                                value={exemplo}
                                onChange={selecionarExemplo}
                            >
                                {exemplosDDL.map(item => (
                                    <option
                                        key={item.id}
                                        value={item.id}
                                    >
                                        {item.titulo}
                                    </option>
                                ))}
                            </Form.Select>

                            <Form.Text>
                                {exemploAtual?.descricao}
                            </Form.Text>

                        </Form.Group>

                        <Form.Group className="mb-3">

                            <Form.Label>
                                <FaCode /> Editor SQL
                            </Form.Label>

                            <Form.Control
                                as="textarea"
                                rows={13}
                                value={sql}
                                onChange={e => setSql(e.target.value)}
                                className="bg-dark text-light font-monospace"
                                spellCheck={false}
                                style={{ fontSize: "0.95rem" }}
                            />

                        </Form.Group>

                        <div className="d-flex flex-wrap gap-2">

                            <Button
                                variant="success"
                                onClick={executar}
                                disabled={!pronto}
                            >
                                <FaPlay /> Executar SQL
                            </Button>

                            <Button
                                variant="outline-secondary"
                                onClick={() => setSql("")}
                            >
                                <FaTrash /> Limpar editor
                            </Button>

                            <Button
                                variant="outline-danger"
                                onClick={reiniciar}
                                disabled={!pronto}
                            >
                                <FaRedo /> Reiniciar BD
                            </Button>

                        </div>

                        {mensagem && (
                            <Alert
                                variant={tipoMensagem}
                                className="mt-3"
                            >
                                {mensagem}
                            </Alert>
                        )}

                    </Col>


                    {/* Explorador da base de dados */}
                    <Col lg={5}>

                        <Card className="h-100 bg-light">

                            <Card.Body>

                                <h5 className="text-success">
                                    <FaDatabase /> CodeLab Shop
                                </h5>

                                <Badge bg="success" className="mb-3">
                                    SQLite — Base de dados em memória
                                </Badge>

                                <h6>
                                    Tabelas existentes ({tabelas.length})
                                </h6>

                                {tabelas.length === 0 ? (

                                    <Alert variant="secondary">
                                        Ainda não existem tabelas.
                                    </Alert>

                                ) : (

                                    <div className="d-grid gap-2">

                                        {tabelas.map(tabela => (

                                            <Button
                                                key={tabela}
                                                variant={
                                                    tabelaSelecionada === tabela
                                                        ? "success"
                                                        : "outline-success"
                                                }
                                                className="text-start"
                                                onClick={() =>
                                                    consultarTabela(tabela)
                                                }
                                            >
                                                <FaTable /> {tabela}
                                            </Button>

                                        ))}

                                    </div>
                                )}

                            </Card.Body>

                        </Card>

                    </Col>

                </Row>


                {/* Estrutura da tabela */}
                {estrutura && (

                    <Card className="mt-4">

                        <Card.Body>

                            <h5 className="text-success">
                                <FaTable /> Estrutura: {tabelaSelecionada}
                            </h5>

                            <Table
                                bordered
                                striped
                                responsive
                                className="mt-3"
                            >

                                <thead className="table-success">

                                    <tr>
                                        <th>Campo</th>
                                        <th>Tipo</th>
                                        <th>PK</th>
                                        <th>NOT NULL</th>
                                        <th>Valor por defeito</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {estrutura.values.map(campo => (

                                        <tr key={campo[0]}>

                                            <td>{campo[1]}</td>
                                            <td>{campo[2]}</td>

                                            <td>
                                                {campo[5] > 0 ? (
                                                    <Badge bg="warning" text="dark">
                                                        <FaKey /> PK
                                                    </Badge>
                                                ) : "—"}
                                            </td>

                                            <td>
                                                {campo[3] === 1
                                                    ? "Sim"
                                                    : "Não"}
                                            </td>

                                            <td>{campo[4] ?? "—"}</td>

                                        </tr>

                                    ))}

                                </tbody>

                            </Table>

                            <small className="text-muted">
                                NOT NULL apresenta a indicação
                                devolvida pelo SQLite.
                                INTEGER PRIMARY KEY tem um
                                comportamento especial neste SGBD.
                            </small>

                            <h6 className="mt-4">
                                <FaKey /> Chaves estrangeiras
                            </h6>

                            {chavesEstrangeiras?.values.length > 0 ? (

                                <TabelaResultados
                                    resultado={chavesEstrangeiras}
                                />

                            ) : (

                                <p className="text-muted">
                                    Não existem chaves estrangeiras.
                                </p>

                            )}

                            <h6 className="mt-4">
                                Restrições e índices UNIQUE
                            </h6>

                            {restricoesUnique?.values.length > 0 ? (

                                <TabelaResultados
                                    resultado={restricoesUnique}
                                />

                            ) : (

                                <p className="text-muted">
                                    Não existem índices UNIQUE
                                    adicionais.
                                </p>

                            )}

                        </Card.Body>

                    </Card>

                )}


                {/* Resultados das consultas SQL */}
                {resultados.length > 0 && (

                    <Card className="mt-4">

                        <Card.Body>

                            <h5 className="text-success">
                                Resultados SQL
                            </h5>

                            {resultados.map((resultado, i) => (

                                <TabelaResultados
                                    key={i}
                                    resultado={resultado}
                                />

                            ))}

                        </Card.Body>

                    </Card>

                )}

                <Alert variant="info" className="mt-4 mb-0">

                    <strong>Nota técnica:</strong> este laboratório
                    utiliza SQLite através do sql.js e WebAssembly.
                    As instruções são realmente executadas no navegador.
                    Os dados não são guardados permanentemente.

                </Alert>

            </Card.Body>

        </Card>
    );
}

export default SimuladorSQLDDL;