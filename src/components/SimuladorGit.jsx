
import { useState } from "react";

import {
    Alert,
    Badge,
    Button,
    Card,
    Col,
    Form,
    Row,
    Tab,
    Table,
    Tabs
} from "react-bootstrap";

import {
    FaGithub,
    FaFolderOpen,
    FaSave,
    FaPlus,
    FaEdit,
    FaTrash,
    FaFileCode,
    FaCodeBranch,
    FaHistory,
    FaTerminal,
    FaCheck
} from "react-icons/fa";

import {
    criarRepositorioVazio,
    criarExemploGit
} from "../data/desenvolvimentoGitHub";

import {
    inicializarRepositorio,
    obterEstadoFicheiros,
    guardarFicheiro,
    eliminarFicheiro,
    adicionarStaging,
    adicionarTodos,
    retirarStaging,
    criarCommit,
    guardarRepositorio,
    carregarRepositorio
} from "../services/servicoGit";

import GestorBranches from "./git/GestorBranches";
import GestorRemote from "./git/GestorRemote";


function SimuladorGit() {

    const [modelo, setModelo] =
        useState(carregarRepositorio);

    const [separador, setSeparador] =
        useState("ficheiros");

    const [mensagem, setMensagem] =
        useState(null);

    const [nomeFicheiro, setNomeFicheiro] =
        useState("");

    const [conteudo, setConteudo] =
        useState("");

    const [ficheiroEmEdicao, setFicheiroEmEdicao] =
        useState(null);

    const [mensagemCommit, setMensagemCommit] =
        useState("");

    const [commitSelecionado, setCommitSelecionado] =
        useState(null);

    const [terminal, setTerminal] =
        useState([]);

    const estados = obterEstadoFicheiros(modelo);

    const quantidadeStaging =
        Object.keys(modelo.staging).length;

    const indicadores = [

        {
            titulo: "Ficheiros",
            valor: Object.keys(modelo.ficheiros).length
        },
        {
            titulo: "Staging",
            valor: quantidadeStaging
        },
        {
            titulo: "Commits",
            valor: modelo.commits.length
        },
        {
            titulo: "Branches",
            valor: Object.keys(modelo.branches).length
        }

    ];


    // Mensagens da aplicação

    function informar(texto, tipo = "success") {

        setMensagem({ texto, tipo });

    }


    // Executar uma operação do serviço Git

    function executar(resultado, comando = "") {

        if (resultado.sucesso) {

            setModelo(resultado.modelo);

        }

        informar(
            resultado.mensagem,
            resultado.sucesso ? "success" : "warning"
        );

        if (comando) {

            setTerminal(anterior => [

                ...anterior,

                {
                    comando,
                    resposta: resultado.mensagem,
                    sucesso: resultado.sucesso
                }

            ]);

        }

        return resultado.sucesso;

    }


    // Limpar formulário

    function limparFormulario() {

        setNomeFicheiro("");
        setConteudo("");
        setFicheiroEmEdicao(null);

    }


    // Substituir o repositório atual

    function substituirRepositorio(novoModelo) {

        if (!window.confirm(
            "Substituir o repositório atual? " +
            "As alterações não guardadas serão perdidas."
        )) {
            return;
        }

        setModelo(novoModelo);

        limparFormulario();

        setMensagemCommit("");
        setCommitSelecionado(null);
        setTerminal([]);
        setSeparador("ficheiros");

        informar("Repositório carregado.");

    }


    // Guardar no localStorage

    function guardar() {

        const resultado = guardarRepositorio(modelo);

        informar(

            resultado
                ? "Repositório guardado neste navegador."
                : "Não foi possível guardar o repositório.",

            resultado ? "success" : "danger"

        );

    }


    // Criar ou atualizar ficheiro

    function submeterFicheiro(e) {

        e.preventDefault();

        const nome = nomeFicheiro.trim();

        if (!nome) {

            informar(
                "Indica o nome do ficheiro.",
                "warning"
            );

            return;

        }

        if (
            ficheiroEmEdicao === null &&
            Object.hasOwn(modelo.ficheiros, nome)
        ) {

            informar(
                "Já existe um ficheiro com esse nome.",
                "warning"
            );

            return;

        }

        const resultado = guardarFicheiro(
            modelo,
            nome,
            conteudo
        );

        if (executar(resultado)) {

            limparFormulario();

        }

    }


    // Editar ficheiro

    function editar(nome) {

        setNomeFicheiro(nome);

        setConteudo(modelo.ficheiros[nome]);

        setFicheiroEmEdicao(nome);

    }


    // Eliminar ficheiro

    function eliminar(nome) {

        if (!window.confirm(
            `Eliminar o ficheiro ${nome}?`
        )) {
            return;
        }

        executar(
            eliminarFicheiro(modelo, nome)
        );

        if (ficheiroEmEdicao === nome) {

            limparFormulario();

        }

    }


    // Criar commit

    function efetuarCommit(e) {

        e.preventDefault();

        const resultado = criarCommit(
            modelo,
            mensagemCommit
        );

        if (executar(
            resultado,
            `git commit -m "${mensagemCommit}"`
        )) {

            setMensagemCommit("");

        }

    }


    // Simular git status

    function consultarEstado() {

        if (!modelo.inicializado) {

            informar(
                "Inicializa primeiro o repositório.",
                "warning"
            );

            return;

        }

        const linhas = [

            `On branch ${modelo.branchAtual}`,

            modelo.commits.length === 0
                ? "No commits yet"
                : `${modelo.commits.length} commit(s) no repositório`

        ];

        const preparados = estados.filter(
            item => item.estadoStaging !== "Sem alterações"
        );

        const pendentes = estados.filter(
            item => item.estadoLocal !== "Sem alterações" && item.estadoLocal !== "Ignorado"
        );

        if (preparados.length) {

            linhas.push("");
            linhas.push("Changes to be committed:");

            preparados.forEach(item => {

                linhas.push(
                    `  ${item.estadoStaging}: ${item.nome}`
                );

            });

        }

        if (pendentes.length) {

            linhas.push("");
            linhas.push("Alterações por preparar:");

            pendentes.forEach(item => {

                linhas.push(
                    `  ${item.estadoLocal}: ${item.nome}`
                );

            });

        }

        if (!preparados.length && !pendentes.length) {

            linhas.push(
                "nothing to commit, working tree clean"
            );

        }

        setTerminal(anterior => [

            ...anterior,

            {
                comando: "git status",
                resposta: linhas.join("\n"),
                sucesso: true
            }

        ]);

        setSeparador("terminal");

    }


    // Simular git log

    function consultarHistorico() {

        const linhas = [];

        let id = modelo.branches[modelo.branchAtual];

        const visitados = new Set();

        while (id && !visitados.has(id)) {

            visitados.add(id);

            const commit = modelo.commits.find(
                item => item.id === id
            );

            if (!commit) {
                break;
            }

            linhas.push(
                `commit ${commit.id}\n` +
                `${commit.mensagem}\n` +
                `${new Date(commit.data).toLocaleString("pt-PT")}\n`
            );

            id = commit.pais[0];

        }

        setTerminal(anterior => [

            ...anterior,

            {
                comando: "git log",
                resposta: linhas.length
                    ? linhas.join("\n")
                    : "Ainda não existem commits neste ramo.",
                sucesso: true
            }

        ]);

        setSeparador("terminal");

    }


    // Cor dos estados dos ficheiros

    function corEstado(estado) {

        switch (estado) {

            case "Ignorado":
                return "dark";

            case "Novo":
                return "success";

            case "Modificado":
                return "warning";

            case "Eliminado":
                return "danger";

            default:
                return "secondary";

        }

    }


    return (

        <Card className="shadow-sm">

            <Card.Header>

                <strong>

                    <FaGithub className="me-2 text-success" />

                    CodeLab Git Lab

                </strong>

            </Card.Header>

            <Card.Body>

                <h4 className="text-success">

                    {modelo.projeto}

                </h4>

                <p className="text-muted">

                    Experimenta o controlo de versões
                    de um projeto de software.

                </p>

                {/* AÇÕES PRINCIPAIS */}

                <div className="d-flex flex-wrap gap-2 mb-4">

                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={() =>
                            substituirRepositorio(
                                criarRepositorioVazio()
                            )
                        }
                    >

                        <FaPlus className="me-2" />

                        Novo repositório

                    </Button>

                    <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() =>
                            substituirRepositorio(
                                criarExemploGit()
                            )
                        }
                    >

                        <FaFolderOpen className="me-2" />

                        CodeLab Shop

                    </Button>

                    <Button
                        variant="success"
                        size="sm"
                        onClick={guardar}
                    >

                        <FaSave className="me-2" />

                        Guardar

                    </Button>

                </div>

                {mensagem && (

                    <Alert
                        variant={mensagem.tipo}
                        dismissible
                        onClose={() => setMensagem(null)}
                    >

                        {mensagem.texto}

                    </Alert>

                )}

                {/* IDENTIFICAÇÃO DO PROJETO */}

                <Form.Group className="mb-3">

                    <Form.Label>
                        Nome do projeto
                    </Form.Label>

                    <Form.Control
                        value={modelo.projeto}
                        onChange={e =>
                            setModelo(anterior => ({
                                ...anterior,
                                projeto: e.target.value
                            }))
                        }
                    />

                </Form.Group>

                {/* INDICADORES */}

                <Row className="g-3 mb-4">

                    {indicadores.map(item => (

                        <Col
                            xs={6}
                            md={3}
                            key={item.titulo}
                        >

                            <Card className="text-center h-100">

                                <Card.Body>

                                    <h3 className="text-success">
                                        {item.valor}
                                    </h3>

                                    <small>
                                        {item.titulo}
                                    </small>

                                </Card.Body>

                            </Card>

                        </Col>

                    ))}

                </Row>

                {/* ESTADO DO REPOSITÓRIO */}

                <div className="d-flex flex-wrap align-items-center gap-2 mb-4">

                    <Badge
                        bg={
                            modelo.inicializado
                                ? "success"
                                : "secondary"
                        }
                    >

                        {modelo.inicializado
                            ? "Git inicializado"
                            : "Git não inicializado"}

                    </Badge>

                    <Badge bg="dark">

                        <FaCodeBranch className="me-1" />

                        {modelo.branchAtual}

                    </Badge>

                    {!modelo.inicializado && (

                        <Button
                            size="sm"
                            variant="outline-success"
                            onClick={() =>
                                executar(
                                    inicializarRepositorio(modelo),
                                    "git init"
                                )
                            }
                        >

                            git init

                        </Button>

                    )}

                    <Button
                        size="sm"
                        variant="outline-secondary"
                        disabled={!modelo.inicializado}
                        onClick={consultarEstado}
                    >

                        git status

                    </Button>

                </div>

                <Tabs
                    activeKey={separador}
                    onSelect={setSeparador}
                    className="mb-4"
                >

                    {/* WORKING DIRECTORY */}

                    <Tab
                        eventKey="ficheiros"
                        title="Ficheiros"
                    >

                        <h5 className="text-success">

                            <FaFileCode className="me-2" />

                            Working Directory

                        </h5>

                        <p className="text-muted">

                            Cria, modifica e elimina
                            ficheiros do projeto. As regras simples do .gitignore
                            da raiz identificam novos ficheiros ignorados.

                        </p>

                        <Card className="mb-4">

                            <Card.Header>

                                {ficheiroEmEdicao
                                    ? "Editar ficheiro"
                                    : "Novo ficheiro"}

                            </Card.Header>

                            <Card.Body>

                                <Form onSubmit={submeterFicheiro}>

                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Nome do ficheiro
                                        </Form.Label>

                                        <Form.Control
                                            value={nomeFicheiro}
                                            placeholder="Ex.: src/Produtos.jsx"
                                            readOnly={ficheiroEmEdicao !== null}
                                            onChange={e =>
                                                setNomeFicheiro(e.target.value)
                                            }
                                        />

                                    </Form.Group>

                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Conteúdo
                                        </Form.Label>

                                        <Form.Control
                                            as="textarea"
                                            rows={8}
                                            value={conteudo}
                                            spellCheck={false}
                                            className="font-monospace"
                                            onChange={e =>
                                                setConteudo(e.target.value)
                                            }
                                        />

                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        variant="success"
                                        className="me-2"
                                    >

                                        <FaSave className="me-2" />

                                        {ficheiroEmEdicao
                                            ? "Atualizar ficheiro"
                                            : "Criar ficheiro"}

                                    </Button>

                                    <Button
                                        type="button"
                                        variant="outline-secondary"
                                        onClick={limparFormulario}
                                    >

                                        Limpar

                                    </Button>

                                </Form>

                            </Card.Body>

                        </Card>

                        <Table
                            responsive
                            bordered
                            hover
                            className="align-middle"
                        >

                            <thead className="table-success">

                                <tr>

                                    <th>Ficheiro</th>
                                    <th>Working Directory</th>
                                    <th>Staging Area</th>
                                    <th>Ações</th>

                                </tr>

                            </thead>

                            <tbody>

                                {estados.map(item => (

                                    <tr key={item.nome}>

                                        <td>

                                            <FaFileCode className="me-2 text-success" />

                                            {item.nome}

                                        </td>

                                        <td>

                                            <Badge bg={corEstado(item.estadoLocal)}>

                                                {item.estadoLocal}

                                            </Badge>

                                        </td>

                                        <td>

                                            <Badge bg={corEstado(item.estadoStaging)}>

                                                {item.estadoStaging}

                                            </Badge>

                                        </td>

                                        <td>

                                            <div className="d-flex flex-wrap gap-1">

                                                <Button
                                                    size="sm"
                                                    variant="outline-primary"
                                                    title="Editar"
                                                    aria-label={`Editar ${item.nome}`}
                                                    disabled={
                                                        !Object.hasOwn(
                                                            modelo.ficheiros,
                                                            item.nome
                                                        )
                                                    }
                                                    onClick={() =>
                                                        editar(item.nome)
                                                    }
                                                >

                                                    <FaEdit />

                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline-danger"
                                                    title="Eliminar"
                                                    aria-label={`Eliminar ${item.nome}`}
                                                    disabled={
                                                        !Object.hasOwn(
                                                            modelo.ficheiros,
                                                            item.nome
                                                        )
                                                    }
                                                    onClick={() =>
                                                        eliminar(item.nome)
                                                    }
                                                >

                                                    <FaTrash />

                                                </Button>

                                                <Button
                                                    size="sm"
                                                    variant="outline-success"
                                                    disabled={
                                                        !modelo.inicializado ||
                                                        item.estadoLocal === "Sem alterações" ||
                                                        item.estadoLocal === "Ignorado"
                                                    }
                                                    onClick={() =>
                                                        executar(
                                                            adicionarStaging(
                                                                modelo,
                                                                item.nome
                                                            ),
                                                            `git add ${item.nome}`
                                                        )
                                                    }
                                                >

                                                    git add

                                                </Button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </Table>

                        {!estados.length && (

                            <Alert variant="secondary">

                                Ainda não existem ficheiros.

                            </Alert>

                        )}

                        <Button
                            variant="success"
                            disabled={
                                !modelo.inicializado ||
                                !estados.some(
                                    item =>
                                        item.estadoLocal !== "Sem alterações" && item.estadoLocal !== "Ignorado"
                                )
                            }
                            onClick={() =>
                                executar(
                                    adicionarTodos(modelo),
                                    "git add ."
                                )
                            }
                        >

                            <FaPlus className="me-2" />

                            git add .

                        </Button>

                    </Tab>


                    {/* STAGING AREA */}

                    <Tab
                        eventKey="staging"
                        title={`Staging Area (${quantidadeStaging})`}
                    >

                        <h5 className="text-success">

                            Staging Area

                        </h5>

                        <p className="text-muted">

                            Alterações preparadas para
                            integrar o próximo commit.

                        </p>

                        {!quantidadeStaging ? (

                            <Alert variant="info">

                                Não existem alterações preparadas.
                                Utiliza git add para adicionar ficheiros.

                            </Alert>

                        ) : (

                            <Table responsive bordered>

                                <thead className="table-success">

                                    <tr>

                                        <th>Ficheiro</th>
                                        <th>Alteração</th>
                                        <th>Ação</th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {estados
                                        .filter(item => item.preparado)
                                        .map(item => (

                                            <tr key={item.nome}>

                                                <td>{item.nome}</td>

                                                <td>

                                                    <Badge bg={corEstado(item.estadoStaging)}>

                                                        {item.estadoStaging}

                                                    </Badge>

                                                </td>

                                                <td>

                                                    <Button
                                                        size="sm"
                                                        variant="outline-secondary"
                                                        onClick={() =>
                                                            executar(
                                                                retirarStaging(
                                                                    modelo,
                                                                    item.nome
                                                                ),
                                                                `git restore --staged ${item.nome}`
                                                            )
                                                        }
                                                    >

                                                        Retirar

                                                    </Button>

                                                </td>

                                            </tr>

                                        ))}

                                </tbody>

                            </Table>

                        )}

                        <Card className="mt-4">

                            <Card.Header>

                                Criar commit

                            </Card.Header>

                            <Card.Body>

                                <Form onSubmit={efetuarCommit}>

                                    <Form.Group className="mb-3">

                                        <Form.Label>
                                            Mensagem do commit
                                        </Form.Label>

                                        <Form.Control
                                            value={mensagemCommit}
                                            placeholder="Ex.: Implementar gestão de produtos"
                                            onChange={e =>
                                                setMensagemCommit(e.target.value)
                                            }
                                        />

                                    </Form.Group>

                                    <Button
                                        type="submit"
                                        variant="success"
                                        disabled={
                                            !modelo.inicializado ||
                                            !quantidadeStaging ||
                                            !mensagemCommit.trim()
                                        }
                                    >

                                        <FaCheck className="me-2" />

                                        git commit

                                    </Button>

                                </Form>

                            </Card.Body>

                        </Card>

                    </Tab>


                    {/* LOCAL REPOSITORY */}

                    <Tab
                        eventKey="commits"
                        title="Commits"
                    >

                        <h5 className="text-success">

                            <FaHistory className="me-2" />

                            Local Repository

                        </h5>

                        <p className="text-muted">

                            Consulta o histórico de versões
                            registadas no repositório local.

                        </p>

                        <Button
                            variant="outline-success"
                            size="sm"
                            className="mb-3"
                            onClick={consultarHistorico}
                            disabled={!modelo.inicializado}
                        >

                            git log

                        </Button>

                        {!modelo.commits.length && (

                            <Alert variant="info">

                                Ainda não existem commits.

                            </Alert>

                        )}

                        {[...modelo.commits]
                            .reverse()
                            .map(commit => (

                                <Card
                                    key={commit.id}
                                    className="mb-3"
                                >

                                    <Card.Body>

                                        <div className="d-flex flex-wrap align-items-center gap-2 mb-2">

                                            <Badge bg="dark">

                                                {commit.id}

                                            </Badge>

                                            <Badge bg="success">

                                                {commit.branch}

                                            </Badge>

                                            <small className="text-muted">

                                                {new Date(commit.data)
                                                    .toLocaleString("pt-PT")}

                                            </small>

                                        </div>

                                        <h6>{commit.mensagem}</h6>

                                        <p className="small text-muted">

                                            {commit.alteracoes.length}
                                            {" ficheiro(s) alterado(s)"}

                                        </p>

                                        <Button
                                            size="sm"
                                            variant="outline-success"
                                            onClick={() =>
                                                setCommitSelecionado(
                                                    commitSelecionado === commit.id
                                                        ? null
                                                        : commit.id
                                                )
                                            }
                                        >

                                            {commitSelecionado === commit.id
                                                ? "Ocultar versão"
                                                : "Consultar versão"}

                                        </Button>

                                        {commitSelecionado === commit.id && (

                                            <div className="mt-3">

                                                {Object.entries(commit.ficheiros)
                                                    .map(([nome, texto]) => (

                                                        <div
                                                            key={nome}
                                                            className="mb-3"
                                                        >

                                                            <strong className="small">

                                                                {nome}

                                                            </strong>

                                                            <pre className="bg-dark text-light p-3 rounded mt-2">

                                                                <code>{texto}</code>

                                                            </pre>

                                                        </div>

                                                    ))}

                                            </div>

                                        )}

                                    </Card.Body>

                                </Card>

                            ))}

                    </Tab>


                    {/* BRANCHES E MERGE */}

                    <Tab
                        eventKey="branches"
                        title="Branches"
                    >

                        <GestorBranches
                            modelo={modelo}
                            executar={executar}
                        />

                    </Tab>

                    {/* TERMINAL */}

                    <Tab
                        eventKey="terminal"
                        title="Terminal"
                    >

                        <h5 className="text-success">

                            <FaTerminal className="me-2" />

                            Terminal Git simulado

                        </h5>

                        <p className="text-muted">

                            Consulta os comandos executados
                            através da interface gráfica.

                        </p>

                        <div
                            className="rounded p-3 mb-3"
                            style={{
                                backgroundColor: "#18251f",
                                minHeight: "250px",
                                maxHeight: "500px",
                                overflowY: "auto",
                                fontFamily: "monospace",
                                fontSize: "0.9rem"
                            }}
                        >

                            <p style={{ color: "#9ce3ad" }}>

                                CodeLab Git Lab — Terminal

                            </p>

                            {terminal.map((item, i) => (

                                <div
                                    key={i}
                                    className="mb-3"
                                >

                                    <div style={{ color: "#9ce3ad" }}>

                                        $ {item.comando}

                                    </div>

                                    <pre
                                        className="mb-0"
                                        style={{
                                            color: item.sucesso
                                                ? "#e4eee7"
                                                : "#ff9999",
                                            whiteSpace: "pre-wrap",
                                            overflowWrap: "anywhere"
                                        }}
                                    >

                                        {item.resposta}

                                    </pre>

                                </div>

                            ))}

                            <span style={{ color: "#9ce3ad" }}>

                                $ _

                            </span>

                        </div>

                        <div className="d-flex flex-wrap gap-2">

                            <Button
                                size="sm"
                                variant="outline-success"
                                disabled={!modelo.inicializado}
                                onClick={consultarEstado}
                            >

                                git status

                            </Button>

                            <Button
                                size="sm"
                                variant="outline-success"
                                disabled={!modelo.inicializado}
                                onClick={consultarHistorico}
                            >

                                git log

                            </Button>

                            <Button
                                size="sm"
                                variant="outline-secondary"
                                onClick={() => setTerminal([])}
                            >

                                Limpar terminal

                            </Button>

                        </div>

                    </Tab>

                    {/* REMOTE REPOSITORY */}

                    <Tab eventKey="remote" title="Remote">

                        <GestorRemote
                            modelo={modelo}
                            executar={executar}
                        />

                    </Tab>

                </Tabs>

                <Alert variant="info" className="mt-4 mb-0">

                    <strong>Importante:</strong>{" "}

                    Este laboratório simula operações Git.
                    Não altera ficheiros reais nem comunica
                    com o GitHub. Utiliza o botão Guardar
                    para conservar o repositório neste navegador.

                </Alert>

            </Card.Body>

        </Card>

    );

}

export default SimuladorGit;
