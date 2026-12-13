import { useState } from "react";

import {
    Alert,
    Badge,
    Button,
    Card,
    Col,
    Form,
    ProgressBar,
    Row,
    Table,
    Tab,
    Tabs
} from "react-bootstrap";

import {
    FaSave,
    FaPlus,
    FaEdit,
    FaTrash,
    FaProjectDiagram,
    FaFolderOpen,
    FaFile
} from "react-icons/fa";

import {
    tiposRequisito,
    prioridades,
    estadosRequisito,
    tiposAtor
} from "../data/analiseModelacao";

import {
    criarModelo,
    carregarExemplo,
    carregarModelo,
    guardarModelo,
    guardarElemento,
    eliminarElemento,
    eliminarRequisito,
    eliminarAtor,
    validarRequisito,
    validarAtor,
    validarCasoUtilizacao,
    calcularIndicadores
} from "../services/servicoModelacao";

import GestorEntidades from "./modelacao/GestorEntidades";
import GestorRelacionamentos from "./modelacao/GestorRelacionamentos";
import GestorInterfaces from "./modelacao/GestorInterfaces";
import DiagramaER from "./modelacao/DiagramaER";
import ExportarModelacao from "./modelacao/ExportarModelacao";

const requisitoVazio = {
    id: "",
    tipo: "Funcional",
    descricao: "",
    prioridade: "Alta",
    estado: "Proposto"
};

const atorVazio = {
    id: "",
    nome: "",
    tipo: "Utilizador",
    descricao: ""
};

const casoVazio = {
    id: "",
    nome: "",
    atores: [],
    requisitos: [],
    preCondicao: "",
    fluxo: "",
    alternativa: "",
    posCondicao: ""
};

// Componente auxiliar para campos de formulário
function Campo({
    titulo,
    valor,
    alterar,
    opcoes,
    linhas
}) {
    return (
        <Form.Group className="mb-3">
            <Form.Label>{titulo}</Form.Label>

            {opcoes ? (
                <Form.Select
                    value={valor}
                    onChange={e => alterar(e.target.value)}
                >
                    {opcoes.map(opcao => (
                        <option key={opcao}>
                            {opcao}
                        </option>
                    ))}
                </Form.Select>
            ) : (
                <Form.Control
                    as={linhas ? "textarea" : "input"}
                    rows={linhas}
                    value={valor}
                    onChange={e => alterar(e.target.value)}
                />
            )}
        </Form.Group>
    );
}

// Botões reutilizáveis de edição e eliminação
function Acoes({ editar, eliminar }) {
    return (
        <div className="d-flex gap-2">
            <Button
                size="sm"
                variant="outline-primary"
                onClick={editar}
                title="Editar"
                aria-label="Editar"
            >
                <FaEdit />
            </Button>

            <Button
                size="sm"
                variant="outline-danger"
                onClick={eliminar}
                title="Eliminar"
                aria-label="Eliminar"
            >
                <FaTrash />
            </Button>
        </div>
    );
}

// Diagrama UML de casos de utilização
function DiagramaCasos({ modelo }) {
    const { atores, casosUtilizacao } = modelo;

    if (!atores.length || !casosUtilizacao.length) {
        return (
            <Alert variant="info">
                Adiciona atores e casos de utilização
                para gerar o diagrama UML.
            </Alert>
        );
    }

    const largura = 900;

    const altura = Math.max(
        320,
        atores.length * 125 + 80,
        casosUtilizacao.length * 85 + 100
    );

    const centroAtor = indice =>
        100 + indice * 125;

    const centroCaso = indice =>
        90 + indice * 85;

    const abreviar = (texto, limite) =>
        texto.length > limite
            ? texto.slice(0, limite - 1) + "…"
            : texto;

    return (
        <div className="overflow-auto border rounded p-3 bg-white">

            <svg
                viewBox={`0 0 ${largura} ${altura}`}
                role="img"
                aria-label="Diagrama UML de casos de utilização"
                style={{
                    width: "100%",
                    minWidth: "650px"
                }}
            >
                {/* Limite do sistema */}
                <rect
                    x="260"
                    y="15"
                    width="620"
                    height={altura - 30}
                    rx="8"
                    fill="#f3f8f5"
                    stroke="#247650"
                    strokeWidth="2"
                />

                <text
                    x="570"
                    y="42"
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="bold"
                    fill="#18543e"
                >
                    {abreviar(
                        modelo.projeto || "Sistema",
                        50
                    )}
                </text>

                {/* Associações */}
                {casosUtilizacao.map((caso, indiceCaso) =>
                    caso.atores.map(idAtor => {
                        const indiceAtor =
                            atores.findIndex(
                                ator => ator.id === idAtor
                            );

                        if (indiceAtor === -1) {
                            return null;
                        }

                        return (
                            <line
                                key={`${caso.id}-${idAtor}`}
                                x1="140"
                                y1={centroAtor(indiceAtor)}
                                x2="370"
                                y2={centroCaso(indiceCaso)}
                                stroke="#64748b"
                                strokeWidth="1.5"
                            />
                        );
                    })
                )}

                {/* Atores */}
                {atores.map((ator, indice) => {
                    const y = centroAtor(indice);

                    return (
                        <g key={ator.id}>
                            <title>{ator.nome}</title>

                            <circle
                                cx="110"
                                cy={y - 30}
                                r="13"
                                fill="white"
                                stroke="#18543e"
                                strokeWidth="2"
                            />

                            <g
                                stroke="#18543e"
                                strokeWidth="2"
                                fill="none"
                            >
                                <line
                                    x1="110"
                                    y1={y - 17}
                                    x2="110"
                                    y2={y + 20}
                                />

                                <line
                                    x1="80"
                                    y1={y}
                                    x2="140"
                                    y2={y}
                                />

                                <line
                                    x1="110"
                                    y1={y + 20}
                                    x2="85"
                                    y2={y + 48}
                                />

                                <line
                                    x1="110"
                                    y1={y + 20}
                                    x2="135"
                                    y2={y + 48}
                                />
                            </g>

                            <text
                                x="110"
                                y={y + 68}
                                textAnchor="middle"
                                fontSize="13"
                                fontWeight="bold"
                                fill="#18543e"
                            >
                                {abreviar(ator.nome, 27)}
                            </text>
                        </g>
                    );
                })}

                {/* Casos de utilização */}
                {casosUtilizacao.map((caso, indice) => (
                    <g key={caso.id}>
                        <title>{caso.nome}</title>

                        <ellipse
                            cx="570"
                            cy={centroCaso(indice)}
                            rx="200"
                            ry="30"
                            fill="#dcefe4"
                            stroke="#247650"
                            strokeWidth="2"
                        />

                        <text
                            x="570"
                            y={centroCaso(indice) + 5}
                            textAnchor="middle"
                            fontSize="14"
                            fill="#18543e"
                        >
                            {abreviar(caso.nome, 45)}
                        </text>
                    </g>
                ))}
            </svg>

            <div className="text-center text-muted small mt-2">
                Diagrama UML gerado automaticamente
                a partir dos atores e casos de utilização.
            </div>
        </div>
    );
}

function SimuladorModelacao() {

    const [modelo, setModelo] = useState(carregarModelo);

    const [separador, setSeparador] =
        useState("projeto");

    const [mensagem, setMensagem] =
        useState(null);

    const [alterado, setAlterado] =
        useState(false);

    const [requisito, setRequisito] =
        useState({ ...requisitoVazio });

    const [ator, setAtor] =
        useState({ ...atorVazio });

    const [caso, setCaso] =
        useState({ ...casoVazio });

    const indicadores = calcularIndicadores(modelo);

    function atualizarModelo(alteracao) {
        setModelo(anterior =>
            typeof alteracao === "function"
                ? alteracao(anterior)
                : { ...anterior, ...alteracao }
        );

        setAlterado(true);
    }

    function informar(texto, tipo = "success") {
        setMensagem({
            texto,
            tipo
        });
    }

    function limparFormularios() {
        setRequisito({ ...requisitoVazio });
        setAtor({ ...atorVazio });
        setCaso({
            ...casoVazio,
            atores: [],
            requisitos: []
        });
    }

    function novoProjeto() {
        if (!window.confirm(
            "Criar um novo projeto? " +
            "Os dados atuais serão substituídos."
        )) {
            return;
        }

        setModelo(criarModelo());
        limparFormularios();
        setAlterado(true);
        setSeparador("projeto");

        informar("Novo projeto criado.");
    }

    function utilizarExemplo() {
        if (!window.confirm(
            "Carregar o exemplo CodeLab Shop? " +
            "Os dados atuais serão substituídos."
        )) {
            return;
        }

        setModelo(carregarExemplo());
        limparFormularios();
        setAlterado(true);

        informar("Exemplo CodeLab Shop carregado.");
    }

    function guardarProjeto() {
        if (!modelo.projeto.trim()) {
            informar(
                "Indica primeiro o nome do projeto.",
                "warning"
            );

            setSeparador("projeto");
            return;
        }

        const resultado = guardarModelo(modelo);

        if (resultado.sucesso) {
            setAlterado(false);
        }

        informar(
            resultado.mensagem,
            resultado.sucesso ? "success" : "danger"
        );
    }

    // Gestão de requisitos
    function submeterRequisito(e) {
        e.preventDefault();

        const erros = validarRequisito(requisito);

        if (erros.length) {
            informar(erros.join(" "), "danger");
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            requisitos: guardarElemento(
                anterior.requisitos,
                {
                    ...requisito,
                    descricao: requisito.descricao.trim()
                },
                requisito.tipo === "Funcional"
                    ? "RF"
                    : "RNF"
            )
        }));

        setRequisito({ ...requisitoVazio });

        informar("Requisito guardado.");
    }

    function removerRequisito(id) {
        if (!window.confirm(
            "Eliminar o requisito e as suas associações?"
        )) {
            return;
        }

        atualizarModelo(anterior =>
            eliminarRequisito(anterior, id)
        );

        setRequisito({ ...requisitoVazio });

        setCaso(anterior => ({
            ...anterior,
            requisitos: anterior.requisitos.filter(
                item => item !== id
            )
        }));

        informar("Requisito eliminado.");
    }

    // Gestão de atores
    function submeterAtor(e) {
        e.preventDefault();

        const erros = validarAtor(ator);

        if (erros.length) {
            informar(erros.join(" "), "danger");
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            atores: guardarElemento(
                anterior.atores,
                {
                    ...ator,
                    nome: ator.nome.trim()
                },
                "AT"
            )
        }));

        setAtor({ ...atorVazio });

        informar("Ator guardado.");
    }

    function removerAtor(id) {
        if (!window.confirm(
            "Eliminar o ator e as suas associações?"
        )) {
            return;
        }

        atualizarModelo(anterior =>
            eliminarAtor(anterior, id)
        );

        setAtor({ ...atorVazio });

        setCaso(anterior => ({
            ...anterior,
            atores: anterior.atores.filter(
                item => item !== id
            )
        }));

        informar("Ator eliminado.");
    }

    // Gestão de casos de utilização
    function submeterCaso(e) {
        e.preventDefault();

        const erros = validarCasoUtilizacao(caso);

        if (erros.length) {
            informar(erros.join(" "), "danger");
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            casosUtilizacao: guardarElemento(
                anterior.casosUtilizacao,
                {
                    ...caso,
                    nome: caso.nome.trim()
                },
                "CU"
            )
        }));

        setCaso({
            ...casoVazio,
            atores: [],
            requisitos: []
        });

        informar("Caso de utilização guardado.");
    }

    function removerCaso(id) {
        if (!window.confirm(
            "Eliminar este caso de utilização?"
        )) {
            return;
        }

        atualizarModelo(anterior => ({
            ...anterior,

            casosUtilizacao: eliminarElemento(
                anterior.casosUtilizacao,
                id
            )
        }));

        setCaso({
            ...casoVazio,
            atores: [],
            requisitos: []
        });

        informar("Caso de utilização eliminado.");
    }

    function alternarAssociacao(campo, id) {
        setCaso(anterior => ({
            ...anterior,

            [campo]: anterior[campo].includes(id)
                ? anterior[campo].filter(
                    item => item !== id
                )
                : [...anterior[campo], id]
        }));
    }

    return (
        <Card className="shadow-sm mb-4">

            <Card.Header>
                <FaProjectDiagram
                    className="me-2 text-success"
                />

                <strong>CodeLab Modeling Lab</strong>
            </Card.Header>

            <Card.Body>

                <h4 className="text-success">
                    {modelo.projeto || "Novo projeto"}
                </h4>

                <p className="text-muted">
                    Analisa e modela a tua aplicação
                    antes de iniciares a implementação.
                </p>

                {/* Barra de ferramentas */}
                <div className="d-flex flex-wrap gap-2 mb-3">

                    <Button
                        variant="outline-secondary"
                        onClick={novoProjeto}
                    >
                        <FaFile className="me-2" />
                        Novo projeto
                    </Button>

                    <Button
                        variant="outline-success"
                        onClick={utilizarExemplo}
                    >
                        <FaFolderOpen className="me-2" />
                        CodeLab Shop
                    </Button>

                    <Button
                        variant="success"
                        onClick={guardarProjeto}
                    >
                        <FaSave className="me-2" />
                        Guardar
                    </Button>

                    {alterado && (
                        <Badge
                            bg="warning"
                            text="dark"
                            className="align-self-center"
                        >
                            Alterações por guardar
                        </Badge>
                    )}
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

                {/* Indicadores */}
                <Row className="g-3 mb-4">

                    {[
                        {
                            titulo: "Requisitos",
                            valor: indicadores.requisitos
                        },
                        {
                            titulo: "Funcionais",
                            valor: indicadores.funcionais
                        },
                        {
                            titulo: "Não funcionais",
                            valor: indicadores.naoFuncionais
                        },
                        {
                            titulo: "Atores",
                            valor: indicadores.atores
                        },
                        {
                            titulo: "Casos de utilização",
                            valor: indicadores.casosUtilizacao
                        }
                    ].map(item => (
                        <Col
                            xs={6}
                            md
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

                <Row className="g-3 mb-4">

                    <Col md={6}>
                        <Form.Label>
                            Validação dos requisitos
                        </Form.Label>

                        <ProgressBar
                            variant="success"
                            now={indicadores.percentagemValidacao}
                            label={`${indicadores.percentagemValidacao}%`}
                        />
                    </Col>

                    <Col md={6}>
                        <Form.Label>
                            Cobertura dos requisitos funcionais
                        </Form.Label>

                        <ProgressBar
                            variant="info"
                            now={indicadores.coberturaFuncional}
                            label={`${indicadores.coberturaFuncional}%`}
                        />
                    </Col>
                </Row>

                <Tabs
                    activeKey={separador}
                    onSelect={setSeparador}
                    className="mb-4"
                >

                    {/* PROJETO */}
                    <Tab
                        eventKey="projeto"
                        title="Projeto"
                    >
                        <Campo
                            titulo="Nome do projeto"
                            valor={modelo.projeto}
                            alterar={valor =>
                                atualizarModelo({
                                    projeto: valor
                                })
                            }
                        />

                        <Campo
                            titulo="Descrição do projeto"
                            valor={modelo.descricao}
                            linhas={4}
                            alterar={valor =>
                                atualizarModelo({
                                    descricao: valor
                                })
                            }
                        />

                        <Campo
                            titulo="Observações"
                            valor={modelo.observacoes}
                            linhas={3}
                            alterar={valor =>
                                atualizarModelo({
                                    observacoes: valor
                                })
                            }
                        />

                        <Alert variant="info">
                            Identifica o projeto e descreve
                            o problema que pretendes resolver.
                        </Alert>
                    </Tab>

                    {/* REQUISITOS */}
                    <Tab
                        eventKey="requisitos"
                        title="Requisitos"
                    >
                        <h5>
                            {requisito.id
                                ? `Editar ${requisito.id}`
                                : "Novo requisito"}
                        </h5>

                        <Form onSubmit={submeterRequisito}>

                            <Row>
                                <Col md={4}>
                                    <Campo
                                        titulo="Tipo"
                                        valor={requisito.tipo}
                                        opcoes={
                                            requisito.id
                                                ? [requisito.tipo]
                                                : tiposRequisito
                                        }
                                        alterar={valor =>
                                            setRequisito({
                                                ...requisito,
                                                tipo: valor
                                            })
                                        }
                                    />
                                </Col>

                                <Col md={4}>
                                    <Campo
                                        titulo="Prioridade"
                                        valor={requisito.prioridade}
                                        opcoes={prioridades}
                                        alterar={valor =>
                                            setRequisito({
                                                ...requisito,
                                                prioridade: valor
                                            })
                                        }
                                    />
                                </Col>

                                <Col md={4}>
                                    <Campo
                                        titulo="Estado"
                                        valor={requisito.estado}
                                        opcoes={estadosRequisito}
                                        alterar={valor =>
                                            setRequisito({
                                                ...requisito,
                                                estado: valor
                                            })
                                        }
                                    />
                                </Col>
                            </Row>

                            <Campo
                                titulo="Descrição do requisito"
                                valor={requisito.descricao}
                                linhas={3}
                                alterar={valor =>
                                    setRequisito({
                                        ...requisito,
                                        descricao: valor
                                    })
                                }
                            />

                            <Button
                                type="submit"
                                variant="success"
                                className="me-2"
                            >
                                <FaPlus className="me-2" />
                                {requisito.id
                                    ? "Atualizar"
                                    : "Adicionar requisito"}
                            </Button>

                            <Button
                                variant="outline-secondary"
                                onClick={() =>
                                    setRequisito({
                                        ...requisitoVazio
                                    })
                                }
                            >
                                Limpar
                            </Button>
                        </Form>

                        <Table
                            responsive
                            bordered
                            hover
                            className="mt-4"
                        >
                            <thead className="table-success">
                                <tr>
                                    <th>ID</th>
                                    <th>Tipo</th>
                                    <th>Descrição</th>
                                    <th>Prioridade</th>
                                    <th>Estado</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {modelo.requisitos.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.tipo}</td>
                                        <td>{item.descricao}</td>

                                        <td>
                                            <Badge bg={
                                                item.prioridade === "Alta"
                                                    ? "danger"
                                                    : item.prioridade === "Média"
                                                        ? "warning"
                                                        : "secondary"
                                            }>
                                                {item.prioridade}
                                            </Badge>
                                        </td>

                                        <td>{item.estado}</td>

                                        <td>
                                            <Acoes
                                                editar={() =>
                                                    setRequisito({
                                                        ...item
                                                    })
                                                }
                                                eliminar={() =>
                                                    removerRequisito(item.id)
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}

                                {!modelo.requisitos.length && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="text-center text-muted"
                                        >
                                            Ainda não existem requisitos.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </Tab>

                    {/* ATORES */}
                    <Tab
                        eventKey="atores"
                        title="Atores"
                    >
                        <h5>
                            {ator.id
                                ? `Editar ${ator.id}`
                                : "Novo ator"}
                        </h5>

                        <Form onSubmit={submeterAtor}>

                            <Row>
                                <Col md={8}>
                                    <Campo
                                        titulo="Nome do ator"
                                        valor={ator.nome}
                                        alterar={valor =>
                                            setAtor({
                                                ...ator,
                                                nome: valor
                                            })
                                        }
                                    />
                                </Col>

                                <Col md={4}>
                                    <Campo
                                        titulo="Tipo"
                                        valor={ator.tipo}
                                        opcoes={tiposAtor}
                                        alterar={valor =>
                                            setAtor({
                                                ...ator,
                                                tipo: valor
                                            })
                                        }
                                    />
                                </Col>
                            </Row>

                            <Campo
                                titulo="Descrição e responsabilidades"
                                valor={ator.descricao}
                                linhas={3}
                                alterar={valor =>
                                    setAtor({
                                        ...ator,
                                        descricao: valor
                                    })
                                }
                            />

                            <Button
                                type="submit"
                                variant="success"
                                className="me-2"
                            >
                                <FaPlus className="me-2" />
                                {ator.id
                                    ? "Atualizar"
                                    : "Adicionar ator"}
                            </Button>

                            <Button
                                variant="outline-secondary"
                                onClick={() =>
                                    setAtor({ ...atorVazio })
                                }
                            >
                                Limpar
                            </Button>
                        </Form>

                        <Table
                            responsive
                            bordered
                            hover
                            className="mt-4"
                        >
                            <thead className="table-success">
                                <tr>
                                    <th>ID</th>
                                    <th>Nome</th>
                                    <th>Tipo</th>
                                    <th>Responsabilidades</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>

                            <tbody>
                                {modelo.atores.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.id}</td>
                                        <td>{item.nome}</td>
                                        <td>{item.tipo}</td>
                                        <td>{item.descricao}</td>

                                        <td>
                                            <Acoes
                                                editar={() =>
                                                    setAtor({ ...item })
                                                }
                                                eliminar={() =>
                                                    removerAtor(item.id)
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}

                                {!modelo.atores.length && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="text-center text-muted"
                                        >
                                            Ainda não existem atores.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </Tab>

                    {/* CASOS DE UTILIZAÇÃO */}
                    <Tab
                        eventKey="casos"
                        title="Casos de utilização"
                    >
                        <h5>
                            {caso.id
                                ? `Editar ${caso.id}`
                                : "Novo caso de utilização"}
                        </h5>

                        <Form onSubmit={submeterCaso}>

                            <Campo
                                titulo="Nome do caso de utilização"
                                valor={caso.nome}
                                alterar={valor =>
                                    setCaso({
                                        ...caso,
                                        nome: valor
                                    })
                                }
                            />

                            <Row className="g-3 mb-3">

                                <Col md={5}>
                                    <Card className="h-100">
                                        <Card.Body>

                                            <h6>Atores associados</h6>

                                            {modelo.atores.map(item => (
                                                <Form.Check
                                                    key={item.id}
                                                    id={`ator-${item.id}`}
                                                    label={item.nome}
                                                    checked={
                                                        caso.atores.includes(
                                                            item.id
                                                        )
                                                    }
                                                    onChange={() =>
                                                        alternarAssociacao(
                                                            "atores",
                                                            item.id
                                                        )
                                                    }
                                                />
                                            ))}

                                            {!modelo.atores.length && (
                                                <small className="text-muted">
                                                    Adiciona primeiro um ator.
                                                </small>
                                            )}
                                        </Card.Body>
                                    </Card>
                                </Col>

                                <Col md={7}>
                                    <Card className="h-100">
                                        <Card.Body>

                                            <h6>Requisitos associados</h6>

                                            {modelo.requisitos.map(item => (
                                                <Form.Check
                                                    key={item.id}
                                                    id={`req-${item.id}`}
                                                    label={
                                                        `${item.id} — ${item.descricao}`
                                                    }
                                                    checked={
                                                        caso.requisitos.includes(
                                                            item.id
                                                        )
                                                    }
                                                    onChange={() =>
                                                        alternarAssociacao(
                                                            "requisitos",
                                                            item.id
                                                        )
                                                    }
                                                />
                                            ))}

                                            {!modelo.requisitos.length && (
                                                <small className="text-muted">
                                                    Adiciona primeiro um requisito.
                                                </small>
                                            )}
                                        </Card.Body>
                                    </Card>
                                </Col>
                            </Row>

                            {[
                                {
                                    campo: "preCondicao",
                                    titulo: "Pré-condições"
                                },
                                {
                                    campo: "fluxo",
                                    titulo: "Fluxo principal"
                                },
                                {
                                    campo: "alternativa",
                                    titulo: "Fluxos alternativos"
                                },
                                {
                                    campo: "posCondicao",
                                    titulo: "Pós-condições"
                                }
                            ].map(item => (
                                <Campo
                                    key={item.campo}
                                    titulo={item.titulo}
                                    valor={caso[item.campo]}
                                    linhas={2}
                                    alterar={valor =>
                                        setCaso({
                                            ...caso,
                                            [item.campo]: valor
                                        })
                                    }
                                />
                            ))}

                            <Button
                                type="submit"
                                variant="success"
                                className="me-2"
                            >
                                <FaPlus className="me-2" />
                                {caso.id
                                    ? "Atualizar"
                                    : "Adicionar caso"}
                            </Button>

                            <Button
                                variant="outline-secondary"
                                onClick={() =>
                                    setCaso({
                                        ...casoVazio,
                                        atores: [],
                                        requisitos: []
                                    })
                                }
                            >
                                Limpar
                            </Button>
                        </Form>

                        <div className="mt-4">

                            {modelo.casosUtilizacao.map(item => (
                                <Card
                                    key={item.id}
                                    className="mb-3"
                                >
                                    <Card.Header className="d-flex justify-content-between align-items-center">
                                        <strong>
                                            {item.id} — {item.nome}
                                        </strong>

                                        <Acoes
                                            editar={() =>
                                                setCaso({
                                                    ...item,
                                                    atores: [...item.atores],
                                                    requisitos: [...item.requisitos]
                                                })
                                            }
                                            eliminar={() =>
                                                removerCaso(item.id)
                                            }
                                        />
                                    </Card.Header>

                                    <Card.Body>

                                        <p>
                                            <strong>Atores:</strong>{" "}
                                            {item.atores.map(id =>
                                                modelo.atores.find(
                                                    a => a.id === id
                                                )?.nome || id
                                            ).join(", ") || "Nenhum"}
                                        </p>

                                        <p>
                                            <strong>Requisitos:</strong>{" "}
                                            {item.requisitos.join(", ") ||
                                                "Nenhum"}
                                        </p>

                                        <p>
                                            <strong>Pré-condições:</strong>{" "}
                                            {item.preCondicao || "—"}
                                        </p>

                                        <p>
                                            <strong>Fluxo principal:</strong>{" "}
                                            {item.fluxo}
                                        </p>

                                        <p>
                                            <strong>Alternativas:</strong>{" "}
                                            {item.alternativa || "—"}
                                        </p>

                                        <p className="mb-0">
                                            <strong>Pós-condições:</strong>{" "}
                                            {item.posCondicao || "—"}
                                        </p>

                                        {(
                                            !item.atores.length ||
                                            !item.requisitos.length
                                        ) && (
                                                <Alert
                                                    variant="warning"
                                                    className="mt-3 mb-0"
                                                >
                                                    Revê as associações deste
                                                    caso de utilização.
                                                </Alert>
                                            )}
                                    </Card.Body>
                                </Card>
                            ))}

                            {!modelo.casosUtilizacao.length && (
                                <Alert variant="secondary">
                                    Ainda não existem casos de utilização.
                                </Alert>
                            )}
                        </div>
                    </Tab>

                    {/* DIAGRAMA UML */}
                    <Tab
                        eventKey="uml"
                        title="Diagrama UML"
                    >
                        <h5>
                            Diagrama de casos de utilização
                        </h5>

                        <p>
                            O diagrama é atualizado automaticamente
                            quando alteras os atores ou as respetivas
                            associações aos casos de utilização.
                        </p>

                        <DiagramaCasos modelo={modelo} />

                        <Alert
                            variant="light"
                            className="border mt-3"
                        >
                            <strong>Legenda:</strong>{" "}
                            os atores encontram-se no exterior
                            do sistema; as elipses representam
                            casos de utilização e as linhas
                            representam associações.
                        </Alert>
                    </Tab>

                    {/* ENTIDADES */}

                    <Tab
                        eventKey="entidades"
                        title="Entidades"
                    >
                        <GestorEntidades
                            modelo={modelo}
                            atualizarModelo={atualizarModelo}
                        />
                    </Tab>

                    {/* RELACIONAMENTOS */}

                    <Tab
                        eventKey="relacionamentos"
                        title="Relacionamentos"
                    >
                        <GestorRelacionamentos
                            modelo={modelo}
                            atualizarModelo={atualizarModelo}
                        />
                    </Tab>

                    {/* DIAGRAMA ER */}

                    <Tab
                        eventKey="diagrama-er"
                        title="Diagrama ER"
                    >
                        <DiagramaER modelo={modelo} />
                    </Tab>

                    {/* INTERFACES */}

                    <Tab
                        eventKey="interfaces"
                        title="Interfaces"
                    >
                        <GestorInterfaces
                            modelo={modelo}
                            atualizarModelo={atualizarModelo}
                        />
                    </Tab>

                    {/* EXPORTAÇÃO */}

                    <Tab
                        eventKey="exportacao"
                        title="Exportação"
                    >
                        <ExportarModelacao
                            modelo={modelo}
                            atualizarModelo={atualizarModelo}
                        />
                    </Tab>
                </Tabs>

                <Alert variant="info" className="mb-0">
                    <strong>Importante:</strong>{" "}
                    utiliza o botão Guardar antes de sair.
                    Os dados são armazenados localmente
                    neste navegador.
                </Alert>

            </Card.Body>
        </Card>
    );
}

export default SimuladorModelacao;