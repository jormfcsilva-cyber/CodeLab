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
    FaShieldAlt,
    FaDatabase,
    FaPlay,
    FaRedo,
    FaTrash,
    FaDownload,
    FaCheckCircle,
    FaTimesCircle
} from "react-icons/fa";

import {
    criarBDSeguranca,
    listarProdutos,
    pesquisarProduto,
    validarProduto,
    verificarPermissao,
    simularOperacao,
    criarLog
} from "../services/servicoSeguranca";

import {
    experienciasSeguranca,
    perfisUtilizador,
    operacoesSeguranca,
    situacoesErro,
    exemplosLogs,
    exemploEnv,
    exemploGitignore,
    exemploConfiguracao
} from "../data/segurancaErros";

const formatarEuros = valor =>
    Number(valor).toLocaleString("pt-PT", {
        style: "currency",
        currency: "EUR"
    });

const coresLog = {
    INFO: "success",
    WARNING: "warning",
    ERROR: "danger"
};

function BlocoCodigo({ children }) {
    return (
        <pre className="bg-dark text-light p-3 rounded">
            <code>{children}</code>
        </pre>
    );
}

function SimuladorSeguranca() {
    const dbRef = useRef(null);

    const [geracao, setGeracao] = useState(0);
    const [pronto, setPronto] = useState(false);
    const [erroBD, setErroBD] = useState("");

    const [experiencia, setExperiencia] = useState("sql");

    const [produtos, setProdutos] = useState([]);
    const [pesquisa, setPesquisa] = useState("Teclado");
    const [resultadoSQL, setResultadoSQL] = useState(null);

    const [nome, setNome] = useState("Teclado");
    const [preco, setPreco] = useState("24.90");
    const [stock, setStock] = useState("15");
    const [resultadoValidacao, setResultadoValidacao] =
        useState(null);

    const [perfil, setPerfil] = useState("cliente");
    const [operacao, setOperacao] = useState("eliminar");
    const [resultadoPermissao, setResultadoPermissao] =
        useState(null);

    const [situacao, setSituacao] = useState("normal");
    const [resultadoErro, setResultadoErro] = useState(null);

    const [logs, setLogs] = useState([]);

    // Inicializar a base de dados
    useEffect(() => {
        let ativo = true;
        let baseDados = null;

        async function inicializar() {
            try {
                baseDados = await criarBDSeguranca();

                if (!ativo) {
                    baseDados.close();
                    baseDados = null;
                    return;
                }

                const dados = listarProdutos(baseDados);

                dbRef.current = baseDados;
                setProdutos(dados);
                setPronto(true);

                setLogs([
                    criarLog(
                        "INFO",
                        "Security Lab iniciado."
                    )
                ]);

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

    // Registar acontecimentos
    function adicionarLog(nivel, mensagem) {
        const registo = criarLog(nivel, mensagem);

        setLogs(anteriores => [
            ...anteriores,
            registo
        ]);
    }

    // Experiência 1 — SQL parametrizado
    function executarPesquisa() {
        try {
            const resultado = pesquisarProduto(
                dbRef.current,
                pesquisa
            );

            setResultadoSQL(resultado);

            adicionarLog(
                "INFO",
                `Consulta parametrizada: ${resultado.dados.length} registo(s).`
            );

        } catch {
            setResultadoSQL({
                sucesso: false,
                dados: [],
                mensagem: "Não foi possível executar a consulta."
            });

            adicionarLog(
                "ERROR",
                "Falha na execução da consulta SQL."
            );
        }
    }

    // Experiência 2 — Validação
    function executarValidacao() {
        const resultado = validarProduto({
            nome,
            preco,
            stock
        });

        setResultadoValidacao(resultado);

        adicionarLog(
            resultado.valido ? "INFO" : "WARNING",
            resultado.valido
                ? "Dados do produto validados."
                : "Validação rejeitou dados inválidos."
        );
    }

    // Experiência 3 — Permissões
    function executarPermissao() {
        const resultado = verificarPermissao(
            perfil,
            operacao
        );

        setResultadoPermissao(resultado);

        adicionarLog(
            resultado.autorizado ? "INFO" : "WARNING",
            `Perfil ${perfil}: ${operacao} — ${resultado.autorizado
                ? "autorizado"
                : "proibido"
            }.`
        );
    }

    // Experiência 4 — Exceções
    function executarSituacao() {
        const resultado = simularOperacao(situacao);

        setResultadoErro(resultado);

        adicionarLog(
            resultado.sucesso
                ? "INFO"
                : resultado.codigo >= 500
                    ? "ERROR"
                    : "WARNING",
            `${resultado.codigo} — ${resultado.mensagem}`
        );
    }

    // Experiência 5 — Exportar logs
    function exportarLogs() {
        const conteudo = logs.map(log =>
            `[${log.data}] [${log.nivel}] ${log.mensagem}`
        ).join("\n");

        const blob = new Blob(
            [conteudo],
            { type: "text/plain;charset=utf-8" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "codelab-security.log";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    // Reiniciar o laboratório
    function reiniciar() {
        setPronto(false);
        setErroBD("");
        setExperiencia("sql");

        setPesquisa("Teclado");
        setResultadoSQL(null);

        setNome("Teclado");
        setPreco("24.90");
        setStock("15");
        setResultadoValidacao(null);

        setPerfil("cliente");
        setOperacao("eliminar");
        setResultadoPermissao(null);

        setSituacao("normal");
        setResultadoErro(null);

        setLogs([]);
        setProdutos([]);

        setGeracao(valor => valor + 1);
    }

    const experienciaAtual = experienciasSeguranca.find(
        item => item.id === experiencia
    );

    const IconeAtual = experienciaAtual.icone;

    return (
        <Card className="shadow-sm mb-4">
            <Card.Body>

                {/* Cabeçalho do laboratório */}
                <div
                    className="text-white rounded p-4 mb-4"
                    style={{ backgroundColor: "#18543e" }}
                >
                    <h3>
                        <FaShieldAlt /> CodeLab — Security Lab
                    </h3>

                    <p className="mb-2">
                        Desenvolver aplicações robustas e seguras
                    </p>

                    <Badge bg="light" text="success">
                        <FaDatabase /> SQLite real — Segurança didática
                    </Badge>
                </div>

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
                        <Spinner animation="border" variant="success" />
                        <p className="mt-2">
                            A inicializar o laboratório...
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Seleção da experiência */}
                        <Row className="g-3 mb-4">
                            {experienciasSeguranca.map(item => {
                                const Icone = item.icone;

                                return (
                                    <Col
                                        xs={6}
                                        lg={4}
                                        key={item.id}
                                    >
                                        <Button
                                            variant={
                                                experiencia === item.id
                                                    ? "success"
                                                    : "outline-success"
                                            }
                                            className="w-100 h-100 py-3"
                                            onClick={() =>
                                                setExperiencia(item.id)
                                            }
                                        >
                                            <Icone size={26} />
                                            <div className="mt-2">
                                                {item.titulo}
                                            </div>
                                        </Button>
                                    </Col>
                                );
                            })}
                        </Row>

                        <Card className="mb-4">
                            <Card.Body>

                                <h4 className="text-success">
                                    <IconeAtual />{" "}
                                    {experienciaAtual.titulo}
                                </h4>

                                <p>
                                    {experienciaAtual.descricao}
                                </p>

                                {/* EXPERIÊNCIA 1 */}
                                {experiencia === "sql" && (
                                    <>
                                        <Alert variant="info">
                                            Os parâmetros SQL permitem
                                            separar as instruções dos
                                            dados introduzidos pelo
                                            utilizador.
                                        </Alert>

                                        <h6>Abordagem insegura</h6>

                                        <BlocoCodigo>
                                            {`// Exemplo conceptual — não executar
// Construir SQL por concatenação de texto
// permite que dados interfiram na consulta.`}
                                        </BlocoCodigo>

                                        <h6 className="text-success">
                                            Abordagem segura
                                        </h6>

                                        <BlocoCodigo>
                                            {`SELECT * FROM Produtos
WHERE nome = ?;

// O valor é enviado separadamente.`}
                                        </BlocoCodigo>

                                        <Form.Group className="mb-3">
                                            <Form.Label>
                                                Nome do produto
                                            </Form.Label>

                                            <Form.Control
                                                value={pesquisa}
                                                onChange={e => {
                                                    setPesquisa(e.target.value);
                                                    setResultadoSQL(null);
                                                }}
                                            />
                                        </Form.Group>

                                        <Button
                                            variant="success"
                                            onClick={executarPesquisa}
                                        >
                                            <FaPlay /> Executar consulta
                                        </Button>

                                        {resultadoSQL && (
                                            <div className="mt-3">
                                                {resultadoSQL.sucesso ? (
                                                    <>
                                                        <Alert variant="success">
                                                            Consulta parametrizada
                                                            executada:{" "}
                                                            {resultadoSQL.dados.length}
                                                            {" "}registo(s).
                                                        </Alert>

                                                        <h6>Parâmetros enviados</h6>

                                                        <BlocoCodigo>
                                                            {JSON.stringify(
                                                                resultadoSQL.parametros,
                                                                null,
                                                                2
                                                            )}
                                                        </BlocoCodigo>

                                                        <h6>Resultado JSON</h6>

                                                        <BlocoCodigo>
                                                            {JSON.stringify(
                                                                resultadoSQL.dados,
                                                                null,
                                                                2
                                                            )}
                                                        </BlocoCodigo>
                                                    </>
                                                ) : (
                                                    <Alert variant="danger">
                                                        {resultadoSQL.mensagem}
                                                    </Alert>
                                                )}
                                            </div>
                                        )}

                                        <h5 className="text-success mt-4">
                                            Produtos existentes
                                        </h5>

                                        <Table
                                            striped
                                            bordered
                                            responsive
                                            size="sm"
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
                                                            {formatarEuros(
                                                                produto.preco
                                                            )}
                                                        </td>
                                                        <td>{produto.stock}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                    </>
                                )}

                                {/* EXPERIÊNCIA 2 */}
                                {experiencia === "validacao" && (
                                    <>
                                        <Alert variant="info">
                                            Os dados devem ser validados
                                            no cliente e novamente
                                            no servidor.
                                        </Alert>

                                        <Form.Group className="mb-3">
                                            <Form.Label>Nome</Form.Label>

                                            <Form.Control
                                                value={nome}
                                                onChange={e => {
                                                    setNome(e.target.value);
                                                    setResultadoValidacao(null);
                                                }}
                                            />
                                        </Form.Group>

                                        <Row className="g-3 mb-3">
                                            <Col md={6}>
                                                <Form.Label>Preço (€)</Form.Label>

                                                <Form.Control
                                                    value={preco}
                                                    onChange={e => {
                                                        setPreco(e.target.value);
                                                        setResultadoValidacao(null);
                                                    }}
                                                />
                                            </Col>

                                            <Col md={6}>
                                                <Form.Label>Stock</Form.Label>

                                                <Form.Control
                                                    value={stock}
                                                    onChange={e => {
                                                        setStock(e.target.value);
                                                        setResultadoValidacao(null);
                                                    }}
                                                />
                                            </Col>
                                        </Row>

                                        <Button
                                            variant="success"
                                            onClick={executarValidacao}
                                        >
                                            <FaCheckCircle /> Validar dados
                                        </Button>

                                        {resultadoValidacao && (
                                            <Alert
                                                className="mt-3"
                                                variant={
                                                    resultadoValidacao.valido
                                                        ? "success"
                                                        : "danger"
                                                }
                                            >
                                                {resultadoValidacao.valido ? (
                                                    <>
                                                        <strong>Dados válidos!</strong>
                                                        <p className="mb-0">
                                                            O produto passou nas
                                                            regras de validação.
                                                        </p>
                                                    </>
                                                ) : (
                                                    <>
                                                        <strong>Dados inválidos</strong>

                                                        <ul className="mb-0">
                                                            {resultadoValidacao.erros.map(
                                                                erro => (
                                                                    <li key={erro}>
                                                                        {erro}
                                                                    </li>
                                                                )
                                                            )}
                                                        </ul>
                                                    </>
                                                )}
                                            </Alert>
                                        )}

                                        <h6 className="mt-4">
                                            Regras de validação
                                        </h6>

                                        <Table bordered striped responsive>
                                            <thead className="table-success">
                                                <tr>
                                                    <th>Campo</th>
                                                    <th>Regra</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>Nome</td>
                                                    <td>Obrigatório; máximo 100 caracteres</td>
                                                </tr>
                                                <tr>
                                                    <td>Preço</td>
                                                    <td>Número finito e superior a zero</td>
                                                </tr>
                                                <tr>
                                                    <td>Stock</td>
                                                    <td>Número inteiro não negativo</td>
                                                </tr>
                                            </tbody>
                                        </Table>
                                    </>
                                )}

                                {/* EXPERIÊNCIA 3 */}
                                {experiencia === "permissoes" && (
                                    <>
                                        <Alert variant="info">
                                            Autenticação identifica o
                                            utilizador. Autorização determina
                                            as operações permitidas.
                                        </Alert>

                                        <Row className="g-3 mb-3">
                                            <Col md={6}>
                                                <Form.Label>
                                                    Perfil autenticado (simulado)
                                                </Form.Label>

                                                <Form.Select
                                                    value={perfil}
                                                    onChange={e => {
                                                        setPerfil(e.target.value);
                                                        setResultadoPermissao(null);
                                                    }}
                                                >
                                                    {perfisUtilizador.map(item => (
                                                        <option
                                                            key={item.valor}
                                                            value={item.valor}
                                                        >
                                                            {item.nome}
                                                        </option>
                                                    ))}
                                                </Form.Select>
                                            </Col>

                                            <Col md={6}>
                                                <Form.Label>Operação</Form.Label>

                                                <Form.Select
                                                    value={operacao}
                                                    onChange={e => {
                                                        setOperacao(e.target.value);
                                                        setResultadoPermissao(null);
                                                    }}
                                                >
                                                    {operacoesSeguranca.map(item => (
                                                        <option
                                                            key={item.valor}
                                                            value={item.valor}
                                                        >
                                                            {item.nome}
                                                        </option>
                                                    ))}
                                                </Form.Select>
                                            </Col>
                                        </Row>

                                        <Button
                                            variant="success"
                                            onClick={executarPermissao}
                                        >
                                            Verificar autorização
                                        </Button>

                                        {resultadoPermissao && (
                                            <Alert
                                                className="mt-3"
                                                variant={
                                                    resultadoPermissao.autorizado
                                                        ? "success"
                                                        : "danger"
                                                }
                                            >
                                                <strong>
                                                    {resultadoPermissao.codigo}
                                                    {" — "}
                                                    {resultadoPermissao.mensagem}
                                                </strong>
                                            </Alert>
                                        )}

                                        <h5 className="text-success mt-4">
                                            Matriz de permissões
                                        </h5>

                                        <Table
                                            bordered
                                            striped
                                            responsive
                                            className="text-center"
                                        >
                                            <thead className="table-success">
                                                <tr>
                                                    <th>Operação</th>

                                                    {perfisUtilizador.map(item => (
                                                        <th key={item.valor}>
                                                            {item.nome}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {operacoesSeguranca.map(op => (
                                                    <tr key={op.valor}>
                                                        <td>{op.nome}</td>

                                                        {perfisUtilizador.map(p => (
                                                            <td key={p.valor}>
                                                                {verificarPermissao(
                                                                    p.valor,
                                                                    op.valor
                                                                ).autorizado ? (
                                                                    <FaCheckCircle
                                                                        className="text-success"
                                                                        title="Permitido"
                                                                    />
                                                                ) : (
                                                                    <FaTimesCircle
                                                                        className="text-danger"
                                                                        title="Proibido"
                                                                    />
                                                                )}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>

                                        <Alert variant="warning">
                                            Esta experiência verifica uma
                                            política de permissões simulada.
                                            Não executa alterações na BD.
                                        </Alert>
                                    </>
                                )}

                                {/* EXPERIÊNCIA 4 */}
                                {experiencia === "excecoes" && (
                                    <>
                                        <BlocoCodigo>
                                            {`try {
    // Executar operação
} catch (erro) {
    // Tratar a exceção
} finally {
    // Libertar recursos
}`}
                                        </BlocoCodigo>

                                        <Form.Group className="mb-3">
                                            <Form.Label>
                                                Selecionar situação
                                            </Form.Label>

                                            <Form.Select
                                                value={situacao}
                                                onChange={e => {
                                                    setSituacao(e.target.value);
                                                    setResultadoErro(null);
                                                }}
                                            >
                                                {situacoesErro.map(item => (
                                                    <option
                                                        key={item.valor}
                                                        value={item.valor}
                                                    >
                                                        {item.nome}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Form.Group>

                                        <Button
                                            variant="success"
                                            onClick={executarSituacao}
                                        >
                                            <FaPlay /> Executar operação
                                        </Button>

                                        {resultadoErro && (
                                            <div className="mt-3">
                                                <Alert
                                                    variant={
                                                        resultadoErro.sucesso
                                                            ? "success"
                                                            : "danger"
                                                    }
                                                >
                                                    <strong>
                                                        {resultadoErro.codigo}
                                                        {" — "}
                                                        {resultadoErro.mensagem}
                                                    </strong>
                                                </Alert>

                                                <Alert variant="info">
                                                    <FaCheckCircle />{" "}
                                                    Bloco finally executado.
                                                    Libertação de recursos
                                                    representada na simulação.
                                                </Alert>

                                                <h6>Resposta da aplicação</h6>

                                                <BlocoCodigo>
                                                    {JSON.stringify(
                                                        resultadoErro,
                                                        null,
                                                        2
                                                    )}
                                                </BlocoCodigo>
                                            </div>
                                        )}
                                    </>
                                )}

                                {/* EXPERIÊNCIA 5 */}
                                {experiencia === "logs" && (
                                    <>
                                        <Alert variant="info">
                                            Os logs permitem acompanhar
                                            a execução da aplicação,
                                            identificar problemas e
                                            diagnosticar erros.
                                        </Alert>

                                        <div className="d-flex flex-wrap gap-2 mb-3">
                                            {exemplosLogs.map(item => (
                                                <Button
                                                    key={item.nivel}
                                                    variant={
                                                        `outline-${coresLog[item.nivel]}`
                                                    }
                                                    onClick={() =>
                                                        adicionarLog(
                                                            item.nivel,
                                                            item.mensagem
                                                        )
                                                    }
                                                >
                                                    Gerar {item.nivel}
                                                </Button>
                                            ))}
                                        </div>

                                        <Table bordered responsive>
                                            <thead className="table-success">
                                                <tr>
                                                    <th>Nível</th>
                                                    <th>Significado</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <Badge bg="success">INFO</Badge>
                                                    </td>
                                                    <td>Funcionamento normal</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <Badge bg="warning" text="dark">
                                                            WARNING
                                                        </Badge>
                                                    </td>
                                                    <td>Situação que exige atenção</td>
                                                </tr>
                                                <tr>
                                                    <td>
                                                        <Badge bg="danger">ERROR</Badge>
                                                    </td>
                                                    <td>Erro durante a execução</td>
                                                </tr>
                                            </tbody>
                                        </Table>

                                        <Alert variant="warning">
                                            Nunca guardar palavras-passe,
                                            tokens ou outros dados
                                            confidenciais nos logs.
                                        </Alert>
                                    </>
                                )}

                                {/* EXPERIÊNCIA 6 */}
                                {experiencia === "credenciais" && (
                                    <>
                                        <Alert variant="danger">
                                            Nunca colocar credenciais reais
                                            no código React ou num
                                            repositório público.
                                        </Alert>

                                        <h5>1. Ficheiro .env — Backend</h5>

                                        <BlocoCodigo>
                                            {exemploEnv}
                                        </BlocoCodigo>

                                        <h5>2. Ficheiro .gitignore</h5>

                                        <BlocoCodigo>
                                            {exemploGitignore}
                                        </BlocoCodigo>

                                        <h5>3. Configuração Node.js</h5>

                                        <BlocoCodigo>
                                            {exemploConfiguracao}
                                        </BlocoCodigo>

                                        <Alert variant="success">
                                            <FaShieldAlt /> As credenciais
                                            devem permanecer no servidor.
                                            O frontend comunica com a API,
                                            não diretamente com o SGBD.
                                        </Alert>

                                        <Alert variant="info">
                                            As variáveis VITE_ utilizadas
                                            no frontend são públicas após
                                            a compilação. Não devem conter
                                            segredos.
                                        </Alert>
                                    </>
                                )}

                            </Card.Body>
                        </Card>

                        {/* Registo transversal de acontecimentos */}
                        <Card className="mb-4">
                            <Card.Body>
                                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                                    <h5 className="text-success mb-0">
                                        Registo de acontecimentos
                                    </h5>

                                    <Badge bg="success">
                                        {logs.length} registo(s)
                                    </Badge>
                                </div>

                                <div
                                    className="bg-dark text-light rounded p-3 mb-3"
                                    style={{
                                        maxHeight: "280px",
                                        overflowY: "auto",
                                        fontFamily: "monospace",
                                        fontSize: "0.85rem",
                                        overflowWrap: "anywhere"
                                    }}
                                >
                                    {logs.length === 0 ? (
                                        <span>Não existem registos.</span>
                                    ) : (
                                        logs.map(log => (
                                            <div
                                                key={log.id}
                                                className="mb-2"
                                            >
                                                <span className="text-light">
                                                    [{log.data}]
                                                </span>
                                                {" "}
                                                <Badge bg={coresLog[log.nivel]}>
                                                    {log.nivel}
                                                </Badge>
                                                {" "}
                                                {log.mensagem}
                                            </div>
                                        ))
                                    )}
                                </div>

                                <div className="d-flex flex-wrap gap-2">
                                    <Button
                                        variant="outline-success"
                                        disabled={logs.length === 0}
                                        onClick={exportarLogs}
                                    >
                                        <FaDownload /> Exportar ficheiro .log
                                    </Button>

                                    <Button
                                        variant="outline-secondary"
                                        disabled={logs.length === 0}
                                        onClick={() => setLogs([])}
                                    >
                                        <FaTrash /> Limpar log
                                    </Button>
                                </div>
                            </Card.Body>
                        </Card>

                        <Button
                            variant="outline-danger"
                            onClick={reiniciar}
                        >
                            <FaRedo /> Reiniciar laboratório
                        </Button>
                    </>
                )}

                <Alert variant="info" className="mt-4 mb-0">
                    <strong>Nota técnica:</strong> as consultas
                    parametrizadas são executadas realmente em
                    SQLite através de sql.js. A autenticação,
                    as permissões e as respostas HTTP são
                    experiências didáticas simuladas.
                    Os dados e logs permanecem em memória
                    até serem reiniciados ou exportados.
                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorSeguranca;