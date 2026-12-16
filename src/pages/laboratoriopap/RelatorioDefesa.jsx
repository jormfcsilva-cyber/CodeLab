import { tarefasRelatorio as tarefas, lerRelatorio, guardarRelatorio } from "../../services/servicoPAP";
import { useState } from "react";
import { Container, Card, Row, Col, Button, Alert, Accordion, Form, ProgressBar, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaGraduationCap, FaArrowLeft, FaBookOpen, FaCalendarAlt, FaPen, FaClipboardCheck, FaDesktop, FaComments } from "react-icons/fa";

const capitulos = [
  ["Elementos iniciais", "Capa, índices, agradecimentos, resumo e abstract. Redige o resumo definitivo após concluir o projeto.", "Apresentar brevemente o objetivo, as tecnologias e os resultados do CodeLab Shop.", "Não antecipar resultados ainda não obtidos."],
  ["1. Introdução", "Contextualização, motivação, objetivos e organização do relatório.", "O CodeLab Shop pretende facilitar a gestão de produtos, clientes e vendas de uma loja.", "Evitar objetivos vagos ou impossíveis de verificar."],
  ["2. Caracterização geral do projeto", "2.1 Contextualização; 2.2 Tecnologias utilizadas; 2.3 Cronograma das atividades.", "Justificar a escolha de React e de uma API REST e apresentar o diagrama de Gantt atualizado.", "Não listar tecnologias sem explicar a sua finalidade."],
  ["3. O Projeto de Aptidão Profissional — PAP", "3.1 Modelação de dados (casos de uso, classes e entidade-relação); 3.2 Logótipo; 3.3 Protótipo; 3.4 Base de dados; 3.5 Padrão de arquitetura; 3.6 Website/jogo/APP; 3.7 Testes. Adaptar ao tipo de projeto.", "Apresentar o modelo de dados do CodeLab Shop, explicar o registo de vendas e documentar os testes de stock insuficiente.", "Não inserir diagramas ou imagens sem legenda e explicação."],
  ["4. Apreciação crítica e conclusão", "4.1 Apreciação crítica do trabalho realizado; 4.2 Conclusão final.", "Comparar os objetivos iniciais com as funcionalidades implementadas e identificar melhorias futuras.", "Não confundir resultados reais com funcionalidades planeadas."],
  ["5. Referências bibliográficas", "Identificar as fontes consultadas segundo as normas APA e as orientações da escola.", "Referenciar a documentação oficial das tecnologias efetivamente consultadas.", "Não incluir fontes que não foram consultadas."],
  ["6. Anexos", "Autoavaliação, manuais de utilização e instalação e outros elementos relevantes, conforme aplicável.", "Incluir instruções para instalar e utilizar a aplicação com dados de demonstração.", "Não divulgar palavras-passe, tokens ou dados pessoais."]
];
const fases = [
  ["1.ª avaliação intermédia", "14 a 18 de dezembro de 2026", "Introdução, objetivos, metodologia, requisitos, planeamento, índice e primeiros diagramas e protótipos."],
  ["2.ª avaliação intermédia", "11 a 15 de janeiro de 2027", "Descrição da implementação, tecnologias, base de dados, interfaces, testes iniciais e evolução do projeto."],
  ["3.ª avaliação intermédia", "26 a 30 de abril de 2027", "Relatório praticamente completo; revisão da redação, evidências, testes e conclusões."],
  ["Entrega final", "7 a 11 de junho de 2027", "Projeto funcional, relatório revisto, referências, manual de utilização e anexos aplicáveis."],
  ["Apresentação e defesa", "5 a 9 de julho de 2027", "Apresentação oral, demonstração prática e defesa das opções técnicas."]
];

const slides = ["Identificação do projeto e do aluno", "Motivação e problema", "Objetivos", "Tecnologias", "Planeamento", "Arquitetura e modelação", "Base de dados (se aplicável)", "Funcionalidades", "Demonstração prática", "Testes e validação", "Dificuldades e soluções", "Conclusões e trabalho futuro"];
const perguntas = [
  ["Porque escolheste estas tecnologias?", "Relaciona a escolha com os requisitos, vantagens e limitações do projeto."],
  ["Como organizaste a arquitetura da aplicação?", "Identifica os componentes, responsabilidades e comunicação entre eles."],
  ["Como garantiste a integridade dos dados?", "Explica validações, restrições e relacionamentos, quando aplicável."],
  ["Como trataste erros inesperados?", "Descreve exceções, mensagens, registos e mecanismos de recuperação efetivamente implementados."],
  ["Como verificaste que a aplicação funciona?", "Apresenta casos de teste, resultados esperados e obtidos, incluindo entradas inválidas."],
  ["Qual foi a principal dificuldade?", "Identifica um problema concreto, a solução adotada e a aprendizagem."],
  ["O que melhorarias numa próxima versão?", "Identifica limitações reais e propostas fundamentadas."]
];

const secoes = [["estrutura", "Estrutura do relatório", FaBookOpen], ["fases", "Relatório por fases", FaCalendarAlt], ["redacao", "Como escrever o relatório", FaPen], ["checklist", "Checklist do relatório", FaClipboardCheck], ["defesa", "Apresentação e defesa", FaDesktop], ["simulador", "Simulador de defesa", FaComments]];

function RelatorioDefesa() {
  const [estado, setEstado] = useState(() => {
    try { return lerRelatorio(); } catch { return {}; }
  });
  const [erro, setErro] = useState(false);
  const [indice, setIndice] = useState(0);
  const [mostrar, setMostrar] = useState(false);
  function atualizarEstado(novo) { try { guardarRelatorio(novo); setEstado(novo); setErro(false); } catch { setErro(true); } }
  const aplicaveis = tarefas.filter((_, i) => estado[i] !== "na").length;
  const concluidas = tarefas.filter((_, i) => estado[i] === "feito").length;
  const percentagem = aplicaveis ? Math.round(concluidas / aplicaveis * 100) : 0;
  return (
    <Container className="py-4">
      <div className="text-center mb-4"><FaGraduationCap size={60} color="#247650" /><h1 className="titulo-principal mt-3">Relatório e defesa</h1><p className="lead">Da documentação técnica à defesa da PAP</p><p className="text-muted">Aprende a documentar, apresentar e defender o teu projeto.</p></div>
      <Alert variant="success">O relatório acompanha o desenvolvimento da PAP. Atualiza-o regularmente, desde a primeira avaliação intermédia.</Alert>
      <Row className="g-3 mb-4">{secoes.map(([id, titulo, Icone], i) => <Col md={6} lg={4} key={id}><Card className="h-100 shadow-sm text-center"><Card.Body><Icone size={32} color="#247650" className="mb-3" /><h5 className="titulo-principal">{i + 1}. {titulo}</h5><Button variant="outline-success" onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })}>Explorar</Button></Card.Body></Card></Col>)}</Row>

      <Card className="mb-4 shadow-sm">
        <Card.Body className="text-center">

          <h4 className="text-success">
            Modelo do relatório PAP 2026/2027
          </h4>

          <p>
            Descarrega o modelo de referência para a elaboração
            do relatório da Prova de Aptidão Profissional.
          </p>

          <p className="text-muted small">
            Formato Word (.docx) — Documento editável
          </p>

          <a
            href={`${import.meta.env.BASE_URL}documentos/Modelo_Relatorio_PAP_2026_2027.docx`}
            download="Modelo_Relatorio_PAP_2026_2027.docx"
            className="btn btn-success"
          >
            Descarregar modelo do relatório
          </a>

        </Card.Body>
      </Card>


      <Card id="estrutura" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">1. Estrutura do relatório</h2><p>Estrutura de referência baseada no modelo do ano anterior. Confirma as normas em vigor com o professor orientador.</p><Accordion>{capitulos.map(([titulo, orientacao, exemplo, evitar], i) => <Accordion.Item eventKey={String(i)} key={titulo}><Accordion.Header>{titulo}</Accordion.Header><Accordion.Body><p><strong>O que escrever:</strong> {orientacao}</p><p><strong>Exemplo — CodeLab Shop:</strong> {exemplo}</p><p className="mb-0"><strong>Evita:</strong> {evitar}</p></Accordion.Body></Accordion.Item>)}</Accordion></Card.Body></Card>
      <Card id="fases" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">2. Relatório por fases</h2><Table responsive bordered><thead className="table-success"><tr><th>Etapa</th><th>Datas</th><th>O que preparar</th></tr></thead><tbody>{fases.map(([fase, data, conteudo]) => <tr key={fase}><th scope="row">{fase}</th><td>{data}</td><td>{conteudo}</td></tr>)}</tbody></Table></Card.Body></Card>
      <Card id="redacao" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">3. Como escrever o relatório</h2><p>Utiliza linguagem técnica clara, identifica as fontes e explica as decisões tomadas. Numera e legenda figuras e tabelas e refere-as no texto.</p><Alert variant="light" className="border"><strong>Exemplo pouco informativo:</strong> Fiz uma base de dados para a loja.</Alert><Alert variant="success"><strong>Exemplo técnico — CodeLab Shop:</strong> O modelo relacional inclui as tabelas Clientes, Produtos, Vendas e DetalhesVenda. As chaves estrangeiras permitem associar cada venda ao cliente e aos respetivos produtos.</Alert><p className="mb-0">Adapta os exemplos ao teu projeto. Distingue sempre o que está planeado, implementado e testado.</p></Card.Body></Card>
      <Card id="checklist" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">4. Checklist do relatório</h2><p>{concluidas}/{aplicaveis} elementos aplicáveis concluídos</p><ProgressBar now={percentagem} label={`${percentagem}%`} variant="success" className="mb-3" />{tarefas.map((t, i) => <Row key={t} className="align-items-center mb-2 g-2"><Col xs={12} md={8}><Form.Label htmlFor={`relatorio-${i}`} className="mb-0">{t}</Form.Label></Col><Col xs={12} md={4}><Form.Select id={`relatorio-${i}`} value={estado[i] || "pendente"} onChange={e => atualizarEstado({ ...estado, [i]: e.target.value })}><option value="pendente">Por concluir</option><option value="feito">Concluído</option><option value="na">Não aplicável</option></Form.Select></Col></Row>)}{erro ? <Alert variant="warning">Não foi possível guardar o progresso neste navegador.</Alert> : <p className="text-muted small">Guardado neste navegador. Incluído na exportação global do CodeLab.</p>}<Button variant="outline-secondary" onClick={() => { if (window.confirm("Reiniciar a checklist do relatório?")) atualizarEstado({}); }}>Reiniciar checklist</Button></Card.Body></Card>
      <Card id="defesa" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">5. Apresentação e defesa</h2><p>Estrutura sugerida para os diapositivos. Adapta-a ao tempo e às regras definidos pela escola.</p><ol>{slides.map(s => <li key={s}>{s}</li>)}</ol><Alert variant="success" className="mb-0">Ensaia a demonstração, prepara dados de teste e uma alternativa caso ocorra uma falha técnica. Não exponhas credenciais ou dados pessoais.</Alert></Card.Body></Card>
      <Card id="simulador" className="shadow-sm mb-4"><Card.Body><h2 className="text-success">6. Simulador de defesa</h2><p>Responde oralmente com base no teu projeto antes de consultar a orientação.</p><p className="text-muted">Pergunta {indice + 1} de {perguntas.length}</p><h4>{perguntas[indice][0]}</h4><Button variant="outline-success" className="my-3" onClick={() => setMostrar(v => !v)}>{mostrar ? "Ocultar orientação" : "Ver orientação"}</Button>{mostrar && <Alert variant="success">{perguntas[indice][1]}</Alert>}<div className="d-flex justify-content-between gap-2"><Button variant="outline-secondary" disabled={indice === 0} onClick={() => { setIndice(i => i - 1); setMostrar(false); }}>Anterior</Button><Button variant="success" onClick={() => { setIndice(i => (i + 1) % perguntas.length); setMostrar(false); }}>{indice === perguntas.length - 1 ? "Recomeçar" : "Seguinte"}</Button></div></Card.Body></Card>
      <Button as={Link} to="/laboratorio-pap" variant="outline-success"><FaArrowLeft className="me-2" />Voltar ao Laboratório PAP</Button>
    </Container>);
}
export default RelatorioDefesa;
