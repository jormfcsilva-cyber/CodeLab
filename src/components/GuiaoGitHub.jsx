import { useState } from "react";
import { Accordion, Card, Form, ProgressBar, Alert } from "react-bootstrap";
import guiao from "../data/guiaoGitHub";
const chave = "codelab-guiao-github-v1";
export default function GuiaoGitHub() {
 const [checks,setChecks]=useState(()=>{try{return JSON.parse(localStorage.getItem(chave)) || {}}catch{return {}}});
 const [erro,setErro]=useState(false);
 const total=guiao.reduce((n,e)=>n+e.passos.length,0);
 const feitos=guiao.reduce((n,e)=>n+e.passos.filter((_,i)=>checks[`${e.id}-${i}`]).length,0);
 function mudar(k,v){const novo={...checks,[k]:v};setChecks(novo);try{localStorage.setItem(chave,JSON.stringify(novo));setErro(false)}catch{setErro(true)}}
 return <Card className="shadow-sm mb-4"><Card.Body><h3 className="text-success">Guião de exploração</h3><p>Realiza as experiências pela ordem indicada. Assinala cada passo após verificar o resultado. Guarda o repositório antes de sair.</p><ProgressBar variant="success" now={100*feitos/total} label={`${feitos}/${total}`} className="mb-3"/>{erro&&<Alert variant="warning">Não foi possível guardar a checklist.</Alert>}<Accordion>{guiao.map(e=><Accordion.Item eventKey={String(e.id)} key={e.id}><Accordion.Header>{e.id}. {e.titulo} — {e.passos.filter((_,i)=>checks[`${e.id}-${i}`]).length}/{e.passos.length}</Accordion.Header><Accordion.Body>{e.passos.map((p,i)=><Form.Check className="mb-3" key={i} id={`git-guiao-${e.id}-${i}`} label={p} checked={!!checks[`${e.id}-${i}`]} onChange={ev=>mudar(`${e.id}-${i}`,ev.target.checked)}/>)}</Accordion.Body></Accordion.Item>)}</Accordion></Card.Body></Card>
}
