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
    FaTrash,
    FaRedo,
    FaTable,
    FaCode,
    FaTerminal
} from "react-icons/fa";

import {
    criarBaseDados,
    executarSQL,
    listarTabelas,
    fecharBaseDados
} from "../services/motorSQL";

import {
    baseDadosDML,
    exemplosDML
} from "../data/sqlDML";


// Componente reutilizável para apresentar resultados SQL

function TabelaResultados({ resultado }) {

    if (!resultado) {
        return null;
    }

    return (
        <>
            <Table bordered striped hover responsive size="sm">

                <thead className="table-success">
                    <tr>
                        {resultado.columns.map((coluna, indice) => (
                            <th key={indice}>
                                {coluna}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {resultado.values.map((linha, indice) => (
                        <tr key={indice}>

                            {linha.map((valor, posicao) => (
                                <td key={posicao}>

                                    {valor === null ? (
                                        <span className="text-muted fst-italic">
                                            NULL
                                        </span>
                                    ) : (
                                        String(valor)
                                    )}

                                </td>
                            ))}

                        </tr>
                    ))}
                </tbody>

            </Table>

            <small className="text-muted">
                {resultado.values.length} registo(s).
            </small>
        </>
    );
}


// Simulador principal

function SimuladorSQLDML() {

    const dbRef = useRef(null);

    const [versao, setVersao] = useState(0);
    const [carregando, setCarregando] = useState(true);

    const [exemploId, setExemploId] = useState(
        exemplosDML[0].id
    );

    const [comando, setComando] = useState(
        exemplosDML[0].sql
    );

    const [resultados, setResultados] = useState([]);
    const [tabelas, setTabelas] = useState([]);

    const [tabelaSelecionada, setTabelaSelecionada] =
        useState("");

    const [registos, setRegistos] = useState(null);

    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] =
        useState("success");


    // Consultar os registos de uma tabela

    function consultarTabela(db, tabela) {

        if (!db || !tabela) {
            setRegistos(null);
            return;
        }

        const nomeSeguro = tabela.replace(/"/g, '""');

        const resposta = executarSQL(
            db,
            `SELECT * FROM "${nomeSeguro}";`
        );

        if (resposta.sucesso) {

            setRegistos(
                resposta.resultados[0] || {
                    columns: [],
                    values: []
                }
            );

        } else {

            setRegistos(null);

            setMensagem(resposta.mensagem);
            setTipoMensagem("danger");
        }
    }


    // Inicializar ou reiniciar a base de dados

    useEffect(() => {

        let cancelado = false;
        let dbLocal = null;

        async function inicializar() {

            setCarregando(true);
            setMensagem("");
            setResultados([]);
            setTabelas([]);
            setRegistos(null);
            setTabelaSelecionada("");

            try {

                dbLocal = await criarBaseDados();

                if (cancelado) {
                    fecharBaseDados(dbLocal);
                    dbLocal = null;
                    return;
                }

                const resposta = executarSQL(
                    dbLocal,
                    baseDadosDML
                );

                if (!resposta.sucesso) {
                    throw new Error(resposta.mensagem);
                }

                dbRef.current = dbLocal;

                const lista = listarTabelas(dbLocal);

                setTabelas(lista);

                const tabelaInicial =
                    lista.includes("Produtos")
                        ? "Produtos"
                        : lista[0] || "";

                setTabelaSelecionada(tabelaInicial);

                consultarTabela(
                    dbLocal,
                    tabelaInicial
                );

                setMensagem(
                    "Base de dados CodeLab Shop inicializada."
                );

                setTipoMensagem("success");

            } catch (erro) {

                if (dbLocal) {
                    fecharBaseDados(dbLocal);
                    dbLocal = null;
                }

                dbRef.current = null;

                if (!cancelado) {
                    setMensagem(erro.message);
                    setTipoMensagem("danger");
                }

            } finally {

                if (!cancelado) {
                    setCarregando(false);
                }
            }
        }

        inicializar();

        return () => {

            cancelado = true;

            if (dbLocal) {

                if (dbRef.current === dbLocal) {
                    dbRef.current = null;
                }

                fecharBaseDados(dbLocal);
                dbLocal = null;
            }
        };

    }, [versao]);


    // Selecionar um exemplo SQL

    function selecionarExemplo(id) {

        const exemplo = exemplosDML.find(
            item => item.id === Number(id)
        );

        if (!exemplo) {
            return;
        }

        setExemploId(exemplo.id);
        setComando(exemplo.sql);
        setResultados([]);
        setMensagem("");
    }


    // Executar o SQL introduzido pelo utilizador

    function executarComando() {

        const db = dbRef.current;

        if (!db) {
            return;
        }

        setResultados([]);

        const resposta = executarSQL(db, comando);

        // Capturar o número de linhas afetadas
        // antes de executar outras consultas

        const linhasAfetadas = resposta.sucesso
            ? db.getRowsModified()
            : 0;

        setTipoMensagem(
            resposta.sucesso ? "success" : "danger"
        );

        if (resposta.sucesso) {

            setResultados(resposta.resultados);

            if (
                /^\s*(INSERT|UPDATE|DELETE)\b/i.test(comando)
                && resposta.resultados.length === 0
            ) {

                setMensagem(
                    `SQL executado com sucesso. ` +
                    `${linhasAfetadas} linha(s) afetada(s) ` +
                    `pela última operação.`
                );

            } else {

                setMensagem(resposta.mensagem);
            }

        } else {

            setMensagem(resposta.mensagem);
        }


        // Atualizar o explorador da base de dados

        try {

            const lista = listarTabelas(db);

            setTabelas(lista);

            const tabelaAtual = lista.includes(
                tabelaSelecionada
            )
                ? tabelaSelecionada
                : lista[0] || "";

            setTabelaSelecionada(tabelaAtual);

            consultarTabela(db, tabelaAtual);

        } catch (erro) {

            setMensagem(erro.message);
            setTipoMensagem("danger");
        }
    }


    // Selecionar uma tabela no explorador

    function selecionarTabela(tabela) {

        setTabelaSelecionada(tabela);

        consultarTabela(
            dbRef.current,
            tabela
        );
    }


    // Limpar o editor SQL

    function limparEditor() {

        setComando("");
        setExemploId("");
        setResultados([]);
        setMensagem("");
    }


    // Repor a base de dados inicial

    function reiniciarBaseDados() {

        setCarregando(true);

        setExemploId(exemplosDML[0].id);
        setComando(exemplosDML[0].sql);

        setVersao(anterior => anterior + 1);
    }


    const exemploAtual = exemplosDML.find(
        item => item.id === exemploId
    );


    return (

        <Card className="shadow-sm mb-4">

            <Card.Body>

                <h4 className="text-success mb-3">
                    <FaDatabase /> Laboratório SQL — DML
                </h4>

                <Alert variant="info">

                    Escreve e executa instruções SQL reais.
                    Consulta os resultados e observa as
                    alterações aos registos da base de dados.

                </Alert>

                {carregando ? (

                    <div className="text-center py-5">

                        <Spinner
                            animation="border"
                            variant="success"
                        />

                        <p className="mt-3">
                            A inicializar o motor SQLite...
                        </p>

                    </div>

                ) : (

                    <>

                        <Row className="g-3">

                            {/* Editor SQL */}

                            <Col lg={7}>

                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        Selecionar exemplo SQL
                                    </Form.Label>

                                    <Form.Select
                                        value={exemploId}
                                        onChange={evento =>
                                            selecionarExemplo(
                                                evento.target.value
                                            )
                                        }
                                    >

                                        <option value="">
                                            Seleciona um exemplo
                                        </option>

                                        {exemplosDML.map(exemplo => (

                                            <option
                                                key={exemplo.id}
                                                value={exemplo.id}
                                            >
                                                {exemplo.titulo}
                                            </option>

                                        ))}

                                    </Form.Select>

                                    {exemploAtual && (

                                        <Form.Text>
                                            {exemploAtual.descricao}
                                        </Form.Text>

                                    )}

                                </Form.Group>


                                <Form.Group className="mb-3">

                                    <Form.Label>
                                        <FaCode /> Editor SQL
                                    </Form.Label>

                                    <Form.Control
                                        as="textarea"
                                        rows={12}
                                        value={comando}
                                        spellCheck={false}
                                        onChange={evento =>
                                            setComando(
                                                evento.target.value
                                            )
                                        }
                                        className="bg-dark text-light font-monospace"
                                        placeholder="Escreve aqui uma instrução SQL..."
                                    />

                                </Form.Group>


                                <div className="d-flex flex-wrap gap-2 mb-3">

                                    <Button
                                        variant="success"
                                        onClick={executarComando}
                                        disabled={
                                            !comando.trim()
                                            || !dbRef.current
                                        }
                                    >
                                        <FaPlay /> Executar SQL
                                    </Button>

                                    <Button
                                        variant="outline-secondary"
                                        onClick={limparEditor}
                                    >
                                        <FaTrash /> Limpar editor
                                    </Button>

                                    <Button
                                        variant="outline-danger"
                                        onClick={reiniciarBaseDados}
                                    >
                                        <FaRedo /> Reiniciar BD
                                    </Button>

                                </div>


                                {mensagem && (

                                    <Alert variant={tipoMensagem}>
                                        {mensagem}
                                    </Alert>

                                )}

                            </Col>


                            {/* Explorador da base de dados */}

                            <Col lg={5}>

                                <Card className="bg-light h-100">

                                    <Card.Body>

                                        <h5 className="text-success">
                                            <FaDatabase /> CodeLab Shop
                                        </h5>

                                        <Badge bg="success" className="mb-3">
                                            SQLite — Base de dados em memória
                                        </Badge>

                                        <p>
                                            Tabelas existentes ({tabelas.length})
                                        </p>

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
                                                        selecionarTabela(tabela)
                                                    }
                                                >
                                                    <FaTable /> {tabela}
                                                </Button>

                                            ))}

                                        </div>

                                        <Alert
                                            variant="secondary"
                                            className="mt-4 mb-0"
                                        >

                                            Seleciona uma tabela para
                                            consultar os seus registos.

                                        </Alert>

                                    </Card.Body>

                                </Card>

                            </Col>

                        </Row>


                        {/* Resultados das instruções SQL */}

                        <Card className="mt-4">

                            <Card.Body>

                                <h5 className="text-success mb-3">
                                    <FaTerminal /> Resultados SQL
                                </h5>

                                {resultados.length > 0 ? (

                                    resultados.map((resultado, indice) => (

                                        <div
                                            key={indice}
                                            className="mb-3"
                                        >

                                            <h6>
                                                Resultado {indice + 1}
                                            </h6>

                                            <TabelaResultados
                                                resultado={resultado}
                                            />

                                        </div>

                                    ))

                                ) : (

                                    <p className="text-muted mb-0">

                                        Sem resultados tabulares.
                                        Executa uma consulta SELECT
                                        para visualizar dados.

                                    </p>

                                )}

                            </Card.Body>

                        </Card>


                        {/* Visualização dos registos da tabela */}

                        <Card className="mt-4">

                            <Card.Body>

                                <h5 className="text-success mb-3">

                                    <FaTable /> Registos: {
                                        tabelaSelecionada || "—"
                                    }

                                </h5>

                                {registos ? (

                                    <TabelaResultados
                                        resultado={registos}
                                    />

                                ) : (

                                    <p className="text-muted">
                                        Nenhuma tabela selecionada.
                                    </p>

                                )}

                            </Card.Body>

                        </Card>

                    </>

                )}

                <Alert variant="warning" className="mt-4 mb-0">

                    <strong>Atenção:</strong> as instruções
                    UPDATE e DELETE sem uma cláusula WHERE
                    podem afetar todos os registos da tabela.

                    A opção Reiniciar BD permite recuperar
                    os dados iniciais do laboratório.

                </Alert>

                <p className="small text-muted mt-3 mb-0">

                    Nota técnica: o laboratório utiliza o motor
                    SQLite através da biblioteca sql.js.
                    Os dados são mantidos em memória e não
                    são guardados permanentemente.

                </p>

            </Card.Body>

        </Card>
    );
}

export default SimuladorSQLDML;