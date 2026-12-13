import { useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import { resolverConflitosRemote, existemAlteracoesPendentes } from "../../services/servicoGit";

export default function GestorConflitos({ modelo, contexto, executar }) {
    const [resolucoes, setResolucoes] = useState({});
    const [opcoes, setOpcoes] = useState({});
    const pendentes = existemAlteracoesPendentes(modelo);
    const completos = contexto.conflitos.every(c => Object.hasOwn(resolucoes, c.nome));
    function escolher(c, opcao) {
        setOpcoes(anterior => ({...anterior, [c.nome]: opcao}));
        setResolucoes(anterior => ({...anterior, [c.nome]: opcao === "local" ? c.local : opcao === "remoto" ? c.remoto : opcao === "eliminar" ? null : c.local ?? c.remoto ?? ""}));
    }
    function concluir() {
        if (!completos || pendentes || !window.confirm("Concluir a resolução e criar um commit de Merge?")) return;
        executar(resolverConflitosRemote(modelo, contexto, resolucoes), `git merge origin/${contexto.ramo} (resolução manual simulada)`);
    }
    return <Card className="mb-4 border-warning">
        <Card.Header className="fw-bold">Resolução de conflitos</Card.Header>
        <Card.Body>
            <Alert variant="warning">Históricos divergentes. Analisa as versões e resolve todos os conflitos. Nenhum ficheiro será alterado antes da confirmação.</Alert>
            <p>Base comum: <code>{contexto.idBase}</code> | Local: <code>{contexto.idLocal}</code> | Remoto: <code>{contexto.idRemoto}</code></p>
            {contexto.conflitos.map(c => <Card key={c.nome} className="mb-3">
                <Card.Header>{c.nome}</Card.Header><Card.Body>
                    <Row className="g-3 mb-3">
                        {[["Versão original",c.base],["Versão local",c.local],["Versão remota",c.remoto]].map(([titulo,valor]) => <Col md={4} key={titulo}><strong>{titulo}</strong><pre className="bg-light border rounded p-2 mt-2" style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",maxHeight:280,overflow:"auto"}}>{valor === null ? "(Ficheiro inexistente)" : valor === "" ? "(Ficheiro vazio)" : valor}</pre></Col>)}
                    </Row>
                    <Form.Label>Escolher resolução</Form.Label>
                    <Form.Select value={opcoes[c.nome] || ""} onChange={e => escolher(c,e.target.value)}>
                        <option value="" disabled>Selecionar opção</option><option value="local">Manter versão local</option><option value="remoto">Aceitar versão remota</option><option value="manual">Combinar manualmente</option><option value="eliminar">Eliminar ficheiro</option>
                    </Form.Select>
                    {Object.hasOwn(resolucoes,c.nome) && <div className="mt-3"><Form.Label>Conteúdo final</Form.Label>{resolucoes[c.nome] === null ? <Alert variant="secondary">O ficheiro será eliminado.</Alert> : <Form.Control as="textarea" rows={10} value={resolucoes[c.nome]} readOnly={opcoes[c.nome] !== "manual"} onChange={e => setResolucoes(a => ({...a,[c.nome]:e.target.value}))}/>}</div>}
                </Card.Body></Card>)}
            {pendentes && <Alert variant="warning">Existem alterações pendentes. Guarda-as num commit antes de integrar.</Alert>}
            <Button variant="success" disabled={!completos || pendentes} onClick={concluir}>Concluir resolução e criar commit de Merge</Button>
        </Card.Body>
    </Card>;
}
