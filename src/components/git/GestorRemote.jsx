
import { useState } from "react";
import GestorConflitos from "./GestorConflitos";

import {
    Alert,
    Badge,
    Button,
    Card,
    Col,
    Form,
    Row,
    Table
} from "react-bootstrap";

import {
    FaGithub,
    FaDesktop,
    FaCloud,
    FaCloudUploadAlt,
    FaCloudDownloadAlt,
    FaSyncAlt,
    FaUserEdit,
    FaLink
} from "react-icons/fa";

import {

    configurarRemote,
    executarPush,
    executarFetch,
    executarPull,
    simularCommitRemoto,
    obterDadosRemote,
    obterEstadoSincronizacao,
    obterConflitosRemote

} from "../../services/servicoGit";


function GestorRemote({ modelo, executar }) {

    const [endereco, setEndereco] = useState(
        "https://github.com/codelab/codelab-shop.git"
    );

    const [nomeFicheiro, setNomeFicheiro] =
        useState("README.md");

    const [conteudo, setConteudo] =
        useState("");

    const [mensagemCommit, setMensagemCommit] =
        useState("");

    const estado = obterEstadoSincronizacao(modelo);

    const remote = obterDadosRemote(modelo);

    const ramo = modelo.branchAtual;
    const conflito = obterConflitosRemote(modelo);


    function configurar(e) {

        e.preventDefault();

        executar(

            configurarRemote(modelo, endereco),

            `git remote add origin ${endereco}`

        );

    }


    function criarCommitColaborador(e) {

        e.preventDefault();

        const resultado = simularCommitRemoto(

            modelo,
            nomeFicheiro,
            conteudo,
            mensagemCommit
        );

        if (executar(resultado, "Simular commit remoto")) {
            setMensagemCommit("");
        }
    }

    return (
        <>
            <h5 className="text-success"><FaGithub className="me-2" />Remote Repository</h5>
            <Alert variant="info">Simulação local: não existe comunicação real com o GitHub.</Alert>
            <Card className="mb-4">
                <Card.Header><FaLink className="me-2" />Configuração do origin</Card.Header>
                <Card.Body>
                    {modelo.remoto ? (
                        <p className="mb-0">Origin: <strong>{modelo.remoto === "origin" ? "origin (exemplo simulado)" : modelo.remoto}</strong></p>
                    ) : (
                        <Form onSubmit={configurar}>
                            <Form.Label>Endereço do repositório</Form.Label>
                            <Form.Control className="mb-3" value={endereco} onChange={e => setEndereco(e.target.value)} required />
                            <Button type="submit" variant="success" disabled={!modelo.inicializado}>git remote add origin</Button>
                        </Form>
                    )}
                </Card.Body>
            </Card>
            <Row className="g-3 mb-4">
                <Col md={6}>
                    <Card className="h-100">
                        <Card.Header><FaDesktop className="me-2" />Local Repository</Card.Header>
                        <Card.Body>
                            <p>Ramo: <Badge bg="success">{ramo}</Badge></p>
                            <p>Commits alcançáveis: <strong>{estado.locais}</strong></p>
                            <p>HEAD: <code>{estado.idLocal || "—"}</code></p>
                            <p className="mb-0">origin/{ramo} conhecido: <code>{estado.idConhecido || "—"}</code></p>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={6}>
                    <Card className="h-100">
                        <Card.Header><FaCloud className="me-2" />Remote Repository</Card.Header>
                        <Card.Body>
                            <p>Ramo: <Badge bg="secondary">{ramo}</Badge></p>
                            <p>Commits alcançáveis: <strong>{estado.remotos}</strong></p>
                            <p>HEAD remoto: <code>{estado.idRemoto || "—"}</code></p>
                            <p className="mb-0">{estado.idRemoto !== estado.idConhecido ? "Referência local por atualizar (Fetch)." : "Referência remota atualizada."}</p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            <Alert variant="light" className="border">
                Comparação com o remoto simulado: <strong>{estado.ahead}</strong> commit(s) à frente e <strong>{estado.behind}</strong> atrás.
            </Alert>
            <div className="d-flex flex-wrap gap-2 mb-4">
                <Button variant="success" disabled={!modelo.remoto || !estado.idLocal} onClick={() => executar(executarPush(modelo), `git push origin ${ramo}`)}><FaCloudUploadAlt className="me-2" />git push</Button>
                <Button variant="outline-success" disabled={!modelo.remoto} onClick={() => executar(executarFetch(modelo), "git fetch origin")}><FaSyncAlt className="me-2" />git fetch</Button>
                <Button variant="outline-success" disabled={!modelo.remoto || !estado.idRemoto} onClick={() => executar(executarPull(modelo), `git pull --no-rebase origin ${ramo}`)}><FaCloudDownloadAlt className="me-2" />git pull</Button>
            </div>
            {conflito && <GestorConflitos key={`${conflito.ramo}:${conflito.idLocal}:${conflito.idRemoto}`} modelo={modelo} contexto={conflito} executar={executar} />}
            <Card className="mb-4">
                <Card.Header><FaUserEdit className="me-2" />Simular um colaborador remoto</Card.Header>
                <Card.Body>
                    <p className="text-muted">Cria ou modifica um ficheiro no ramo remoto atual, sem alterar os ficheiros locais.</p>
                    <Form onSubmit={criarCommitColaborador}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nome do ficheiro</Form.Label>
                            <Form.Control value={nomeFicheiro} onChange={e => setNomeFicheiro(e.target.value)} required />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Conteúdo completo do ficheiro</Form.Label>
                            <Form.Control as="textarea" rows={5} value={conteudo} onChange={e => setConteudo(e.target.value)} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mensagem do commit</Form.Label>
                            <Form.Control value={mensagemCommit} onChange={e => setMensagemCommit(e.target.value)} required />
                        </Form.Group>
                        <Button type="submit" variant="success" disabled={!modelo.remoto || !estado.idRemoto || !nomeFicheiro.trim() || !mensagemCommit.trim()}>Criar commit remoto</Button>
                    </Form>
                </Card.Body>
            </Card>
            <h5 className="text-success">Ramos remotos</h5>
            <Table responsive bordered className="align-middle">
                <thead className="table-success"><tr><th>Ramo</th><th>Commit remoto</th><th>Referência conhecida</th></tr></thead>
                <tbody>
                    {Object.entries(remote.branches).map(([nome, id]) => (
                        <tr key={nome}><td>{nome}</td><td><code>{id}</code></td><td><code>{remote.referencias[nome] || "—"}</code></td></tr>
                    ))}
                    {!Object.keys(remote.branches).length && <tr><td colSpan={3}>Ainda não existem ramos remotos.</td></tr>}
                </tbody>
            </Table>
            <h5 className="text-success">Histórico remoto</h5>
            <Table responsive bordered>
                <thead className="table-success"><tr><th>Commit</th><th>Mensagem</th><th>Autor</th></tr></thead>
                <tbody>
                    {[...remote.commits].reverse().map(commit => (
                        <tr key={commit.id}><td><code>{commit.id}</code></td><td>{commit.mensagem}</td><td>{commit.autor || "Local"}</td></tr>
                    ))}
                    {!remote.commits.length && <tr><td colSpan={3}>Ainda não existem commits remotos.</td></tr>}
                </tbody>
            </Table>
            <Alert variant="info">O Pull integra por fast-forward ou merge a três vias. Se existirem conflitos ao nível dos ficheiros, a integração é interrompida. Usa Guardar no Git Lab para conservar o estado no navegador.</Alert>
        </>
    );
}

export default GestorRemote;
