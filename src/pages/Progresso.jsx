import { tarefasRelatorio, lerRelatorio } from "../services/servicoPAP";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import { Alert, Badge, Button, Card, Col, Container, Form, ProgressBar, Row, Table } from "react-bootstrap";
import { FaChartBar, FaFileExcel, FaPrint, FaDownload, FaUpload } from "react-icons/fa";
import useProgresso, { validarCopiaProgresso } from "../hooks/useProgresso";

const modulos = [
    ["Programação", ["Algoritmos", "Variáveis e tipos de dados", "Estruturas de decisão", "Estruturas de repetição", "Funções", "Arrays e listas"]],
    ["Programação Orientada a Objetos", ["Classes e objetos", "Atributos e métodos", "Encapsulamento", "Herança", "Polimorfismo", "Aplicação prática da POO"]],
    ["Bases de Dados", ["Conceitos fundamentais", "Modelo ER", "Modelo relacional", "SQL DDL", "SQL DML", "Aplicação prática de bases de dados"]],
    ["Ligação a Bases de Dados", ["Arquitetura de aplicações", "Tecnologias de acesso a dados", "Operações CRUD", "REST API", "Segurança e tratamento de erros", "Aplicação Full Stack"]],
    ["Laboratório PAP", ["Ideia e anteprojeto", "Planeamento e Gantt", "Análise e modelação", "Desenvolvimento e GitHub"]]
];
const normalizar = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const aliases = {
    linguagemsqlddl: "SQL DDL", linguagemsqldml: "SQL DML", arquiteturadasaplicacoes: "Arquitetura de aplicações", analisemodelacao: "Análise e modelação",
    modeloentidaderelacionamento: "Modelo ER", modelagemer: "Modelo ER", modelorelacionaldedados: "Modelo relacional",
    ddl: "SQL DDL", sqlddl: "SQL DDL", dml: "SQL DML", sqldml: "SQL DML",
    aplicacaopraticabd: "Aplicação prática de bases de dados", aplicacaopraticadasbasesdedados: "Aplicação prática de bases de dados",
    arquiteturaaplicacoes: "Arquitetura de aplicações", tecnologiasacessodados: "Tecnologias de acesso a dados",
    crud: "Operações CRUD", apirest: "REST API", segurancaeerros: "Segurança e tratamento de erros", fullstack: "Aplicação Full Stack"
};
const catalogo = modulos.flatMap(([modulo, temas]) => temas.map(tema => ({ modulo, tema })));
const identificar = tema => { const chave = normalizar(tema); return catalogo.find(t => normalizar(t.tema) === normalizar(aliases[chave] ?? tema)); };
const nota = n => Number(n).toLocaleString("pt-PT", { maximumFractionDigits: 2 });
const data = s => new Date(s).toLocaleString("pt-PT");

function Progresso() {
    const { progresso, exportarProgresso, importarProgresso } = useProgresso();
    const [relatorio, setRelatorio] = useState(() => { try { return lerRelatorio(); } catch { return null; } });
    const linhasPAP = tarefasRelatorio.map((t,i)=>[t, relatorio?.[i] ?? "pendente"]);
    const feitos = linhasPAP.filter(([,v])=>v==="feito").length;
    const na = linhasPAP.filter(([,v])=>v==="na").length;
    const aplicaveis = linhasPAP.length-na;
    const percentagem = aplicaveis ? Math.round(feitos/aplicaveis*100) : 0;
    const estadoTexto = v => ({feito:"Concluído",pendente:"Por concluir",na:"Não aplicável"}[v]);
    const [mensagemJSON, setMensagemJSON] = useState(null);
    const [aImportar, setAImportar] = useState(false);
    const [filtro, setFiltro] = useState("");
    const [nome, setNome] = useState("");
    const [ocupado, setOcupado] = useState(false);
    const [erro, setErro] = useState("");
    const resultados = useMemo(() => progresso.filter(r => r && typeof r.tema === "string" && Number.isFinite(r.classificacao) && r.classificacao >= 0 && r.classificacao <= 20 && Number.isFinite(Date.parse(r.data))).map(r => {
        const t = identificar(r.tema);
        return { ...r, temaOriginal: r.tema, tema: t?.tema ?? r.tema, modulo: t?.modulo ?? "Outros temas" };
    }).sort((a,b) => Date.parse(a.data)-Date.parse(b.data)), [progresso]);
    const resumo = useMemo(() => {
        const mapa = new Map();
        for (const r of resultados) {
            const chave = normalizar(r.tema);
            const anterior = mapa.get(chave);
            mapa.set(chave, { tema:r.tema, modulo:r.modulo, tentativas:(anterior?.tentativas ?? 0)+1, melhor:Math.max(anterior?.melhor ?? 0,r.classificacao), ultima:r.classificacao, data:r.data });
        }
        return [...mapa.values()];
    }, [resultados]);
    const media = resumo.length ? resumo.reduce((s,r)=>s+r.melhor,0)/resumo.length : null;
    const melhor = resumo.length ? Math.max(...resumo.map(r=>r.melhor)) : null;
    const avaliados = resumo.filter(r=>r.modulo !== "Outros temas").length;
    const visiveis = resultados.filter(r=>!filtro || r.modulo===filtro);
    const grafico = visiveis.slice(-20);
    const consolidar = resumo.filter(r=>r.melhor<10);

    function exportarJSON() {
        setMensagemJSON(null);
        try {
            const copia = exportarProgresso();
            validarCopiaProgresso(copia);
            const url = URL.createObjectURL(new Blob([JSON.stringify(copia, null, 2)], {type:"application/json"}));
            const a = document.createElement("a");
            a.href = url;
            a.download = "CodeLab_Progresso.json";
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            setMensagemJSON({tipo:"success", texto:`Cópia de segurança preparada: ${copia.resultados.length} tentativas.`});
        } catch (e) {
            setMensagemJSON({tipo:"danger", texto:e.message || "Não foi possível exportar o progresso."});
        }
    }

    async function importarJSON(evento) {
        const ficheiro = evento.target.files?.[0];
        evento.target.value = "";
        if (!ficheiro) return;
        setMensagemJSON(null);
        setAImportar(true);
        try {
            if (ficheiro.size > 5 * 1024 * 1024) throw new Error("O ficheiro excede o limite de 5 MB.");
            const copia = JSON.parse(await ficheiro.text());
            const novos = validarCopiaProgresso(copia);
            if (!window.confirm(`Importar ${novos.length} tentativas? Confirma que o ficheiro contém os teus próprios resultados. Os questionários existentes serão preservados e os IDs repetidos ignorados.${copia.versao === 2 ? " A checklist atual será substituída pela do ficheiro." : " A checklist atual será preservada."}`)) return;
            const { importados, duplicados } = importarProgresso(copia);
            setRelatorio(lerRelatorio());
            setMensagemJSON({tipo:"success", texto:`Importação concluída: ${importados} novas tentativas; ${duplicados} duplicados ignorados.`});
        } catch (e) {
            setMensagemJSON({tipo:"danger", texto:`Importação não concluída: ${e.message || "ficheiro inválido"}.`});
        } finally { setAImportar(false); }
    }

    async function exportar() {
        setOcupado(true); setErro("");
        try {
            const lib = await import("exceljs");
            const Excel = lib.default ?? lib;
            const livro = new Excel.Workbook();
            const folha = livro.addWorksheet("Resumo");
            folha.addRow(["CodeLab — O meu progresso", nome]);
            folha.addRow(["Data de exportação", new Date()]);
            folha.addRow(["Temas avaliados", avaliados, "Questionários", resultados.length]);
            folha.addRow(["Média das melhores notas", media, "Melhor nota", melhor]);
            folha.addRow([]);
            folha.addRow(["Módulo", "Tema", "Tentativas", "Melhor nota", "Última nota"]);
            resumo.forEach(r=>folha.addRow([r.modulo,r.tema,r.tentativas,r.melhor,r.ultima]));
            const hist = livro.addWorksheet("Histórico");
            hist.addRow(["Data", "Módulo", "Tema", "Corretas", "Total", "Classificação"]);
            resultados.forEach(r=>hist.addRow([new Date(r.data),r.modulo,r.tema,r.corretas,r.total,r.classificacao]));
            for (const [ws,linha] of [[folha,6],[hist,1]]) {
                ws.columns.forEach((c,i)=>c.width=i===1||i===2?38:25);
                ws.getRow(linha).eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF247650"}};});
                ws.views=[{state:"frozen",ySplit:linha}];
            }
            hist.getColumn(1).numFmt="dd/mm/yyyy hh:mm";
            hist.getColumn(6).numFmt="0.00";
            folha.getColumn(4).numFmt="0.00"; folha.getColumn(5).numFmt="0.00";
            folha.getCell("B2").numFmt="dd/mm/yyyy hh:mm";
            if (relatorio === null) throw new Error("Checklist local inválida.");
            const pap = livro.addWorksheet("Relatório PAP");
            pap.addRow(["Progresso", `${feitos}/${aplicaveis}`, `${percentagem}%`]);
            pap.addRow(["Elemento", "Estado"]);
            linhasPAP.forEach(([t,v])=>pap.addRow([t,estadoTexto(v)]));
            pap.getColumn(1).width=48; pap.getColumn(2).width=24; pap.getColumn(3).width=16;
            pap.getRow(2).eachCell(c=>{c.font={bold:true,color:{argb:"FFFFFFFF"}};c.fill={type:"pattern",pattern:"solid",fgColor:{argb:"FF247650"}};});
            const buffer=await livro.xlsx.writeBuffer();
            const url=URL.createObjectURL(new Blob([buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
            const a=document.createElement("a"); a.href=url; a.download="CodeLab_Progresso.xlsx"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
        } catch(e) { console.error(e); setErro("Não foi possível exportar o ficheiro Excel."); }
        finally {setOcupado(false);}
    }

    return <Container className="py-4 codelab-progresso">
        <style>{`@media print { body * { visibility:hidden; } .codelab-progresso, .codelab-progresso * { visibility:visible; } .codelab-progresso { position:absolute; left:0; top:0; width:100%; max-width:none; } .codelab-progresso .nao-imprimir, .codelab-progresso .nao-imprimir * { display:none !important; } .codelab-progresso .table-responsive { overflow:visible !important; } .codelab-progresso tr { break-inside:avoid; } }`}</style>
        <div className="text-center mb-4"><FaChartBar size={60} color="#247650"/><h1 className="titulo-principal mt-3">O meu progresso</h1><p className="lead">Acompanha a tua evolução</p></div>
        <Alert variant="info">Os resultados são guardados neste navegador. Realizar um questionário regista uma tentativa; não comprova a conclusão de todas as atividades do tema.</Alert>
        <Row className="g-3 mb-4">{[[`${avaliados} / ${catalogo.length}`,"Temas avaliados"],[resultados.length,"Questionários realizados"],[media===null?"—":nota(media),"Média das melhores notas / 20"],[melhor===null?"—":nota(melhor),"Melhor classificação / 20"]].map(([v,t])=><Col xs={6} lg={3} key={t}><Card className="shadow-sm h-100 text-center"><Card.Body><h2 className="text-success">{v}</h2><span>{t}</span></Card.Body></Card></Col>)}</Row>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Progresso por módulo</h3>{modulos.map(([m,temas])=>{const n=resumo.filter(r=>r.modulo===m).length;return <div key={m} className="mb-3"><div className="d-flex justify-content-between"><span>{m}</span><strong>{n}/{temas.length}</strong></div><ProgressBar variant="success" now={n/temas.length*100} label={`${Math.round(n/temas.length*100)}%`}/><small className="text-muted">{temas.filter(t=>!resumo.some(r=>r.tema===t)).join(" · ") || "Todos os temas avaliados"}</small></div>})}{resumo.some(r=>r.modulo==="Outros temas")&&<Alert variant="warning" className="mb-0">Existem resultados com nomes de temas não reconhecidos. Mantêm-se no histórico e no resumo, mas não contam para as barras dos módulos.</Alert>}</Card.Body></Card>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Progresso do relatório PAP</h3>{relatorio===null?<Alert variant="warning">Não foi possível ler a checklist local.</Alert>:<><p>{feitos}/{aplicaveis} elementos aplicáveis concluídos · {na} não aplicáveis · {aplicaveis-feitos} por concluir</p><ProgressBar variant="success" now={percentagem} label={`${percentagem}%`} className="mb-3"/><Table responsive striped size="sm"><thead><tr><th>Elemento</th><th>Estado</th></tr></thead><tbody>{linhasPAP.map(([t,v])=><tr key={t}><td>{t}</td><td>{estadoTexto(v)}</td></tr>)}</tbody></Table></>}<Button as={Link} to="/laboratorio-pap/relatorio-defesa" variant="outline-success" className="nao-imprimir">Consultar checklist do relatório</Button></Card.Body></Card>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Evolução das aprendizagens</h3><Form.Select className="mb-3 nao-imprimir" value={filtro} onChange={e=>setFiltro(e.target.value)} aria-label="Filtrar módulo"><option value="">Todos os módulos</option>{[...modulos.map(m=>m[0]),"Outros temas"].map(m=><option key={m}>{m}</option>)}</Form.Select><p className="text-muted">{filtro||"Todos os módulos"} — últimas 20 tentativas, por ordem cronológica.</p>{grafico.length?<svg viewBox="0 0 640 230" width="100%" role="img" aria-label="Gráfico de classificações de zero a vinte valores">{[0,5,10,15,20].map(v=><g key={v}><line x1="40" x2="620" y1={200-v*9} y2={200-v*9} stroke="#ddd"/><text x="30" y={204-v*9} textAnchor="end" fontSize="12" fill="currentColor">{v}</text></g>)}<polyline fill="none" stroke="#247650" strokeWidth="3" points={grafico.map((r,i)=>`${50+i*560/Math.max(1,grafico.length-1)},${200-r.classificacao*9}`).join(" ")}/>{grafico.map((r,i)=><circle key={i} cx={50+i*560/Math.max(1,grafico.length-1)} cy={200-r.classificacao*9} r="5" fill="#247650"><title>{r.tema}: {nota(r.classificacao)} — {data(r.data)}</title></circle>)}</svg>:<p>Ainda não existem tentativas neste filtro.</p>}</Card.Body></Card>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Resultados por tema</h3><Table responsive striped hover size="sm"><thead><tr><th>Tema</th><th>Tentativas</th><th>Melhor / 20</th><th>Última / 20</th></tr></thead><tbody>{resumo.map(r=><tr key={r.tema}><td>{r.tema}<small className="d-block text-muted">{r.modulo}</small></td><td>{r.tentativas}</td><td><Badge bg={r.melhor>=10?"success":"secondary"}>{nota(r.melhor)}</Badge></td><td>{nota(r.ultima)}</td></tr>)}</tbody></Table>{!resumo.length&&<p>Realiza o teu primeiro questionário para começar.</p>}<h5>Objetivos de aprendizagem</h5><p>{consolidar.length?`Sugestão: rever ${consolidar.map(r=>r.tema).join(", ")} (melhor nota inferior a 10).`:"Explora os temas ainda não avaliados e procura melhorar os teus resultados."}</p></Card.Body></Card>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Histórico de aprendizagem</h3><Table responsive striped size="sm"><thead><tr><th>Data</th><th>Tema</th><th>Corretas</th><th>Nota / 20</th></tr></thead><tbody>{[...visiveis].reverse().map((r,i)=><tr key={`${r.id}-${i}`}><td>{data(r.data)}</td><td>{r.tema}</td><td>{r.corretas}/{r.total}</td><td>{nota(r.classificacao)}</td></tr>)}</tbody></Table>{!visiveis.length&&<p>Sem resultados.</p>}</Card.Body></Card>
        <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Exportar relatório</h3><Form.Group className="mb-3 nao-imprimir"><Form.Label>Nome e turma (opcional)</Form.Label><Form.Control value={nome} onChange={e=>setNome(e.target.value)} placeholder="Nome — Turma"/></Form.Group>{nome&&<p>Aluno: {nome}</p>}<p>O Excel inclui todas as tentativas, independentemente do filtro. A impressão respeita o filtro do histórico.</p><div className="d-flex flex-wrap gap-2 nao-imprimir"><Button variant="success" disabled={ocupado||relatorio===null} onClick={exportar}><FaFileExcel className="me-2"/>{ocupado?"A exportar…":"Exportar Excel"}</Button><Button variant="outline-success" onClick={()=>window.print()}><FaPrint className="me-2"/>Imprimir / PDF</Button></div>{erro&&<Alert variant="danger" className="mt-3">{erro}</Alert>}</Card.Body></Card>
        <Card className="shadow-sm mb-4 nao-imprimir"><Card.Body>
            <h3 className="text-success">Cópia de segurança do progresso</h3>
            <p>Exporta os teus resultados e a checklist em JSON para continuares noutro computador ou navegador. Importa apenas os teus próprios resultados.</p>
            <div className="d-flex flex-wrap gap-2">
                <Button variant="outline-success" disabled={aImportar || relatorio===null} onClick={exportarJSON}><FaDownload className="me-2"/>Exportar progresso (JSON)</Button>
                <Button as="label" htmlFor="importar-progresso-json" variant="outline-success" disabled={aImportar}><FaUpload className="me-2"/>{aImportar ? "A importar…" : "Importar progresso (JSON)"}</Button>
                <input id="importar-progresso-json" type="file" accept=".json,application/json" className="visually-hidden" disabled={aImportar} onChange={importarJSON} />
            </div>
            <small className="text-muted d-block mt-2">Os resultados existentes são preservados. Os identificadores repetidos são ignorados. Esta cópia inclui os questionários e a checklist do relatório PAP, não os restantes dados dos simuladores.</small>
            {mensagemJSON && <Alert variant={mensagemJSON.tipo} className="mt-3 mb-0" role="status">{mensagemJSON.texto}</Alert>}
        </Card.Body></Card>
    </Container>;
}
export default Progresso;
